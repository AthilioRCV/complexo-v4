# Stormfy (player de música)

O Stormfy é o sistema de som da base: o comando `/som` abre um player estilo Spotify, com busca de músicas, curtidas e playlists, que toca no **som do carro** (bluetooth), numa **caixa de som JBL** que o jogador segura ou coloca no chão, ou numa **mesa de DJ** fixa no mapa. Quem está perto escuta.

Esta página explica como ele funciona por dentro, com quais serviços externos ele se comunica, quais dados trafegam e como desligá-lo ou hospedá-lo por conta própria.

::: info Resumo
O Stormfy, na forma em que vem nesta base, **depende de serviços externos** para funcionar:

- **API externa:** a interface do player está configurada para usar uma API hospedada fora da base (`131.196.197.2:3000`). A `STORMFYAPI` incluída na pasta só é usada se o endereço for alterado no código.
- **Dados do jogador:** as chamadas à API levam o identificador `license` do FiveM do jogador, codificado em base64 (formato reversível), além do IP e dos termos de busca.
- **Histórico:** a `STORMFYAPI` incluída também consulta um arquivo nesse mesmo servidor externo.
- **Áudio:** as músicas vêm do SoundCloud por meio do forhub.io, um conversor de terceiros. O áudio é carregado pelo jogo de cada jogador que está perto do som.
- **Acesso à API:** a `STORMFYAPI` incluída não valida a identidade de quem faz a chamada.

Quem prefere não depender de terceiros pode [desligar o Stormfy](#desligar-o-stormfy) sem afetar o resto da base, [hospedar a API por conta própria](#hospedar-a-api-voce-mesmo) ou usar uma alternativa open source, como o [ATHILIO FY](#alternativa-recomendada-athilio-fy).
:::

## Alternativa recomendada: ATHILIO FY

A recomendação desta documentação para som no jogo é o **ATHILIO FY**, um player de música **open source** do mesmo autor desta base. Por ser open source, qualquer pessoa pode ler o código e conferir com quais serviços ele se comunica, o que não é possível no Stormfy, que tem partes ofuscadas e minificadas.

::: tip Em breve no GitHub
O repositório do ATHILIO FY ainda não foi publicado. Quando sair, esta seção vai trazer o link e o passo a passo de instalação. Até lá, você pode [desligar o Stormfy](#desligar-o-stormfy) com segurança: nenhum outro recurso da base depende dele.
:::

## As duas partes

| Parte | Onde | O que é | Roda onde |
|---|---|---|---|
| `stormfy` | [`resources/[complexo]/stormfy`](../../resources/[complexo]/stormfy) | Recurso do FiveM: comando `/som`, caixa de som, som no carro, mesa de DJ e a interface (NUI) | Servidor FiveM + PC de cada jogador |
| `STORMFYAPI` | [`resources/[complexo]/STORMFYAPI`](../../resources/[complexo]/STORMFYAPI) | Programa Node.js separado (Express) com a busca, curtidas, playlists e links de áudio | Fora do FiveM: você roda com `start.bat` (`node .`) |

A `STORMFYAPI` **não é um recurso do FiveM** (não tem `fxmanifest.lua`). O `ensure [complexo]` do `server.cfg` não a inicia: ela só roda se alguém abrir o `start.bat`.

### Arquivos do `stormfy`

| Arquivo | Legível? | Papel |
|---|---|---|
| [`fxmanifest.lua`](../../resources/[complexo]/stormfy/fxmanifest.lua) | Sim | Declara os scripts, a NUI `dist/index.html` e o modelo da caixa de som |
| [`client.config.lua`](../../resources/[complexo]/stormfy/client.config.lua) | Sim | Configurações do lado do jogador (volume, tecla, vida mínima…) |
| [`server.config.js`](../../resources/[complexo]/stormfy/server.config.js) | Sim | Permissão, comando, alcance por veículo, mesas de DJ |
| [`adapter.lua`](../../resources/[complexo]/stormfy/adapter.lua) | Sim | Liga o Stormfy às permissões do vRP (`exports.hasPermission`) |
| [`server.js`](../../resources/[complexo]/stormfy/server.js) | Minificado, mas legível | Lógica do servidor: cria a caixa de som, sincroniza a música, gera o token |
| [`client.lua`](../../resources/[complexo]/stormfy/client.lua) | **Não** (ofuscado com Luraph) | Lógica do jogador: áudio 3D, distância, interiores |
| [`dist/app.js`](../../resources/[complexo]/stormfy/dist/app.js) | Minificado, mas legível | A interface do player (Svelte + Axios). **Aqui está o IP externo** |
| `stream/rojo_jblboombox.*` | — | Modelo 3D da caixa de som JBL |

## Como funciona

```mermaid
sequenceDiagram
    autonumber
    participant J as Jogador (PC / NUI)
    participant S as Servidor FiveM (stormfy)
    participant X as 131.196.197.2:3000<br/>(API externa)
    participant SC as SoundCloud
    participant FH as forhub.io
    participant A as Host do arquivo de áudio
    participant P as Jogadores por perto

    J->>S: /som
    S->>S: Verifica permissão "Admin" no vRP
    S-->>J: Abre a interface
    J->>S: getToken
    S-->>J: token fixo + x-player-id (license em base64 + assinatura)
    J->>X: GET likes, playlists, history (com license)
    J->>X: GET search?title=... (o que o jogador digitou)
    X->>SC: busca na API do SoundCloud
    J->>X: POST download (ID da faixa)
    X->>SC: link público da faixa
    X->>FH: pede o link de download
    X-->>J: URL do arquivo de áudio
    J->>S: play(veículo ou caixa, URL, volume)
    S->>P: URL vai no state bag da entidade
    J->>A: baixa e toca o áudio
    P->>A: cada jogador perto também baixa e toca
```

Passo a passo:

1. **`/som`**: o servidor confere se o jogador tem a permissão configurada (`Admin` por padrão) e manda abrir a interface. Sem permissão, aparece "Você não tem permissão".
2. **Token**: ao abrir, a interface pede ao servidor um token (`getToken`). O servidor responde com:
   - `authorization`: um valor **fixo**, igual para todo mundo;
   - `x-player-id`: o `license` do jogador **em base64** + um ponto + uma assinatura SHA-256 (feita com uma chave fixa escrita no `server.js`).
3. **Interface → API**: a interface manda esses dois cabeçalhos em **todas** as chamadas para `http://131.196.197.2:3000/client`. O endereço está fixo em [`dist/app.js`](../../resources/[complexo]/stormfy/dist/app.js), na linha `baseURL`.
4. **Busca e playlists**: a API consulta o SoundCloud e guarda curtidas e playlists num banco MySQL, separadas pelo `x-player-id`.
5. **Tocar**: a API pede ao forhub.io um link de download da faixa e devolve esse link. A interface manda ao servidor `play` com a URL.
6. **Sincronizar**: o servidor cria a caixa de som (ou usa o carro) e coloca a URL, o volume e o alcance no **state bag** da entidade. O `client.lua` de cada jogador por perto lê isso e toca o áudio em 3D. Essa parte do client é ofuscada, então é **inferência** a partir do `server.js`.

## Conexões externas

Esta é a lista completa de endereços fora do seu servidor encontrados no código.

| Destino | Quem se conecta | Quando | O que vai junto |
|---|---|---|---|
| **`131.196.197.2:3000`** (HTTP, sem criptografia) | **PC de cada jogador** que abre o `/som` | Ao abrir, buscar, curtir, criar playlist, tocar | IP do jogador, **`license` do FiveM** (base64, legível), token fixo, termos buscados, IDs das músicas |
| **`131.196.197.2:80`** `/history.json` | A sua `STORMFYAPI`, se você rodar | Toda chamada a `/client/history` | IP do seu servidor |
| `api-v2.soundcloud.com` | A API (a externa ou a sua) | Busca, curtidas, playlists, download | `client_id` do SoundCloud, termos e IDs |
| `www.forhub.io` | A API (a externa ou a sua) | Cada música tocada | Link público da faixa no SoundCloud |
| Host do link de áudio (devolvido pelo forhub, varia) | **PC do jogador que toca e de todos por perto** | Enquanto a música toca | IP dos jogadores |
| `code.jquery.com` | PC de **todo jogador** | Quando o recurso carrega no jogo | IP do jogador |
| `picsum.photos` | PC do jogador | Música sem capa | IP do jogador |

### O IP `131.196.197.2`

- Ele aparece em dois lugares: na interface ([`dist/app.js`](../../resources/[complexo]/stormfy/dist/app.js), porta `3000`) e na API ([`STORMFYAPI/index.js`](../../resources/[complexo]/STORMFYAPI/index.js), porta `80`, rota do histórico). Também aparece como `Server.Host` no [`config.json`](../../resources/[complexo]/STORMFYAPI/config.json), mas lá ele só é usado no texto do log de inicialização.
- Esta documentação não identifica o responsável por esse endereço. Vale considerar que quem opera essa API:
  - recebe o `license` e o IP dos jogadores que usam o `/som`;
  - recebe os termos de busca;
  - armazena curtidas e playlists;
  - controla a disponibilidade do player: se a API sair do ar, o `/som` deixa de funcionar.
- Base64 é só uma codificação, não criptografia: o `license` pode ser lido por quem recebe a chamada.

::: warning A `STORMFYAPI` incluída não é usada por padrão
Mesmo com o `start.bat` rodando, a interface continua chamando o endereço externo, porque ele está fixo no `app.js`. Para usar a sua API, veja [Hospedar a API você mesmo](#hospedar-a-api-voce-mesmo).
:::

## Permissões e configuração

### `server.config.js`

| Opção | Valor na base | O que faz |
|---|---|---|
| `permission` | `'Admin'` | Grupo do vRP que pode usar o `/som`. **Só admins usam o som.** Para liberar a todos, use `false`. Também aceita um por modo: `{ radio: 'Grupo', bluetooth: 'Grupo' }` |
| `command` | `'som'` | Nome do comando |
| `prop` | `'rojo_jblboombox'` | Modelo da caixa de som (vem em `stream/`) |
| `maxDistance` | `Infinity` | Distância máxima entre o jogador e o som antes de parar. `Infinity` = nunca para |
| `dj` | 1 mesa | Mesas de DJ: posição da mesa, da caixa, alcance, volume e permissão (`perm.som`, um grupo que **não existe** na base, então ninguém usa a mesa) |
| `range.vehicle` | `'*': 48` e alguns carros `[100,150]` | Alcance em metros e volume (%) do som no carro. `[100,150]` = 100 m e 150% |
| `range.radio` | `[20, 50]` | Caixa de som: 20 m e 50% |
| `blacklist` | `['spawn_do_veiculo']` | Veículos sem som (o valor é só um exemplo) |
| `allowBluetoothOnBikes` | `false` | Som em motos |

`/som` sozinho abre o player. `/som 50` muda o volume para 50%. `/som off` e `/som on` silenciam ou voltam a tocar **só para você**.

### `client.config.lua`

| Opção | Valor na base | O que faz |
|---|---|---|
| `refreshRate` | `4` | Quantas vezes por segundo a posição do som é atualizada (máximo útil: 10) |
| `realism` | `true` | Abafa o som dentro de veículos fechados |
| `realismIgnore` | `amarokbr` | Veículos ignorados pelo realismo |
| `baseVolume` | `0.5` | Volume máximo geral (0 a 1) |
| `dropRadioKey` | `'g'` | Tecla para colocar ou pegar a caixa do chão |
| `minimumHealth` | `101` | Vida mínima para abrir o player |
| `stopOnDeath` | `true` | Para a música quando o jogador morre |
| `blockedInteriors` | vazio | Interiores onde o som não toca |
| `notify` | função | Mensagens de permissão, volume e on/off |

## Desligar o Stormfy

### O que acontece se você desligar

O Stormfy é independente: **nenhum outro recurso da base usa ele**. Foi feita uma busca por `stormfy`, pelos eventos `lafy:` e pelo modelo `rojo_jblboombox` em toda a base, e nada fora do próprio recurso faz referência a eles. Desligando:

- o comando `/som` deixa de existir;
- som no carro, caixa de som JBL e mesa de DJ param de funcionar;
- o modelo da caixa de som deixa de ser baixado pelos jogadores;
- **os jogadores param de se conectar ao `131.196.197.2`, ao forhub.io e ao `code.jquery.com`**;
- o resto do servidor continua igual.

O módulo [`vrp/modules/spotify.lua`](../../resources/vrp/modules/spotify.lua) e a coluna `accounts.spotify` (uma assinatura de 30 dias) têm nome parecido, mas são do vRP e **não** fazem referência ao Stormfy. Desligar o Stormfy não mexe neles.

### Como desligar

O `server.cfg` inicia a pasta inteira com `ensure [complexo]`, então não dá para pular um recurso só pelo `server.cfg`. O jeito certo é **tirar a pasta de dentro do `[complexo]`**:

1. Pare o servidor.
2. Crie a pasta `resources/[desativados]` (o nome é livre; ela só não pode estar no `server.cfg`).
3. Mova `resources/[complexo]/stormfy` e `resources/[complexo]/STORMFYAPI` para lá.
4. Se você rodava a API, feche a janela do `start.bat`.
5. Inicie o servidor. No console não deve aparecer mais `stormfy`.

```text
resources/
├── [complexo]/          ← sem stormfy e STORMFYAPI
├── [desativados]/       ← não está no server.cfg, nada aqui inicia
│   ├── stormfy/
│   └── STORMFYAPI/
├── [system]/
└── [weapons]/
```

Para religar, mova as pastas de volta.

::: tip Só por um momento
Para testar sem mexer em pastas, digite `stop stormfy` no console do servidor. Isso dura até o próximo reinício.
:::

### Limpeza opcional

- **Banco `stormfy`**: guarda só curtidas e playlists. Se você nunca usou a sua API, ele está vazio. Para apagar: `DROP DATABASE stormfy;`
- **Regras de firewall do `Ports.cmd`**: se alguém rodou esse arquivo, o Windows está aceitando conexões de fora nas portas **3000, 3306 (MySQL), 8080 e 80**, além da 30120 do FiveM. Para remover as que não são do FiveM, rode no PowerShell como administrador:

```powershell
"3000","3306","8080","80" | ForEach-Object {
  Remove-NetFirewallRule -DisplayName "$_ TCP" -ErrorAction SilentlyContinue
  Remove-NetFirewallRule -DisplayName "$_ UDP" -ErrorAction SilentlyContinue
}
```

## Alternativas à API externa

Além do [ATHILIO FY](#alternativa-recomendada-athilio-fy), há duas formas de ter som no jogo sem a API externa.

### Opção 1: trocar pelo `xsound`

A base já tem o [`xsound`](../resources/system-dependencies.md) em `[system]`, que toca áudio 3D a partir de uma URL **sem nenhum serviço externo obrigatório**. Um script próprio de som com `xsound` evita todo o fluxo SoundCloud/forhub, mas é preciso escrever a interface.

### Opção 2: hospedar a API você mesmo {#hospedar-a-api-voce-mesmo}

Assim, a interface fala com a **sua** máquina. O SoundCloud e o forhub continuam sendo usados, mas pela sua API, sem o IP desconhecido no meio.

**1. Apontar a interface para a sua API.** Em [`stormfy/dist/app.js`](../../resources/[complexo]/stormfy/dist/app.js), troque o `baseURL`:

```js
// antes
baseURL: "http://131.196.197.2:3000/client",
// depois (IP público ou domínio do SEU servidor)
baseURL: "http://SEU_IP_OU_DOMINIO:3000/client",
```

A interface roda no PC de cada jogador, então o endereço precisa ser alcançável pela internet. `127.0.0.1` só funcionaria para quem joga na própria máquina do servidor.

**2. Tirar o histórico externo.** Em [`STORMFYAPI/index.js`](../../resources/[complexo]/STORMFYAPI/index.js), as duas rotas `/client/history` buscam `http://131.196.197.2/history.json`. Troque pelas versões abaixo, que usam o `history.json` da própria pasta:

```js
const history = require("./history.json");

app.get('/client/history', (req, res) => res.status(200).json(history));
app.post('/client/history', (req, res) => res.status(200).json(history));
```

**3. Configurar o `config.json`:**

```json
{
  "Sound": { "ClientId": "SEU_CLIENT_ID_DO_SOUNDCLOUD", "MaxResults": "25" },
  "Server": { "Host": "SEU_IP_OU_DOMINIO", "Port": "3000" },
  "Database": { "Host": "127.0.0.1", "User": "stormfy", "Password": "UMA_SENHA_FORTE", "Database": "stormfy" }
}
```

- `ClientId`: a API usa a `api-v2` do SoundCloud, que **não é uma API pública oficial**. O `client_id` é o do site do SoundCloud e pode parar de funcionar a qualquer momento. Quando a busca começar a dar erro, é ele.
- `Database`: crie um usuário MySQL só para o banco `stormfy` em vez de usar `root` sem senha. Importe o [`database.sql`](../../resources/[complexo]/STORMFYAPI/database.sql).

**4. Instalar e iniciar:** rode `install.bat` (que faz `npm i`) e depois `start.bat`. Deve aparecer `Conexão ao banco de dados estabelecida.`

**5. Abrir só a porta 3000.** **Não** rode o `Ports.cmd`, que também abre o MySQL (3306) para a internet. Libere só a 3000:

```powershell
New-NetFirewallRule -DisplayName "Stormfy API 3000" -Direction Inbound -Protocol TCP -LocalPort 3000 -Action Allow
```

**6. Conferir a identidade do jogador.** A API aceita qualquer `x-player-id` sem verificar a assinatura, então dá para ler e mudar as playlists de outra pessoa. Para fechar isso, adicione esta verificação no `index.js`, logo depois de `app.use(express.json());`. `STORMFY_SECRET` deve ser a mesma chave usada na assinatura do `getToken` em `stormfy/server.js`. O ideal é trocar essa chave fixa por uma sua nos dois lados.

```js
const crypto = require("crypto");
const SECRET = process.env.STORMFY_SECRET;

app.use("/client", (req, res, next) => {
  const [license64, sig] = String(req.headers["x-player-id"] || "").split(".");
  const expected = license64 && crypto.createHash("sha256").update(license64 + SECRET).digest("base64url");
  if (!sig || sig !== expected) return res.status(401).json({ error: "Jogador não autenticado." });
  next();
});
```

::: warning Rotas que a interface usa e a API não tem
A interface chama algumas rotas que **não existem** no `index.js`. Com a API local, estas ações falham, retornando 404:

| Ação no player | Rota |
|---|---|
| Descurtir uma música | `DELETE /client/likes/:id` |
| Apagar playlist | `DELETE /client/playlists/:id` |
| Editar nome ou capa da playlist | `PUT /client/playlists/:id` |
| Tirar música da playlist | `DELETE /client/playlists/:playlist/:musica` |
| Salvar histórico | `PUT /client/history` |
| Migrar curtidas antigas | `PUT /client/likes` |
| Baixar uma música só | `POST /client/:id/download` |

A API externa pode ter essas rotas, mas a versão que está na base não tem.
:::

## Outros pontos do código

| Ponto | Onde | Efeito |
|---|---|---|
| Verificação de licença substituída | `stormfy/server.js`, evento `onResourceStart` | O token do servidor é um valor fixo e o log imprime "Authentication succeeded" sem consultar nenhum serviço. Os nomes de evento (`lafy:`) sugerem um script de terceiros. Verifique a licença de uso do script original antes de usá-lo |
| Dependência ausente `ThnAC` | `stormfy/fxmanifest.lua` (`shared_script "@ThnAC/natives.lua"`) | O recurso `ThnAC` não existe na base. **Requer validação** no console ao iniciar. Se aparecer erro de arquivo não encontrado, apague essa linha do manifest |
| URL de áudio não validada | `stormfy/server.js`, método `play` | O servidor aceita qualquer URL vinda do jogador e repassa aos jogadores por perto. Um jogador com permissão pode fazer os outros carregarem um endereço qualquer, o que revela o IP deles a esse endereço |
| Histórico pode derrubar a API | `STORMFYAPI/index.js`, rotas `/client/history` | Se o `131.196.197.2` estiver fora do ar, o erro não é tratado. No Node.js 15 ou mais novo, um erro assim encerra o processo, e a API inteira cai |
| jQuery por CDN | `stormfy/dist/index.html` | Todo jogador baixa o jQuery do `code.jquery.com` quando o recurso carrega, mesmo sem usar o `/som` |
| Ganchos de outros scripts | `stormfy/server.js` | Dispara `MQCU:R` e `nyo_modules:addSafeEntity` ao criar a caixa de som. Nenhum dos dois existe na base, então não têm efeito |

## Ver também

- [Integrações](../configuration/integrations.md#stormfyapi): rotas da API e o `config.json`
- [Segurança](../operations/security.md#stormfyapi): exposição da API e das portas
- [Mundo, atividades e mídia](../resources/world-and-activities.md#stormfy): ficha do recurso
- [Limitações conhecidas](../reference/known-limitations.md): código ofuscado e dependências ausentes
