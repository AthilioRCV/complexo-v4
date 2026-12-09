# Segurança

Como deixar a sua instalação segura antes de abrir para jogadores. Nenhum valor sensível é reproduzido aqui.

> [!CAUTION]
> Achou uma falha na base? **Não abra issue pública.** Siga a [política de segurança](https://github.com/AthilioRCV/complexo-v4/security/policy) e reporte em privado.

## Troque webhooks, chaves e IDs pelos seus

Alguns arquivos de configuração vêm com valores preenchidos. Substitua **todos** pelos seus antes de subir o servidor:

| Arquivo | O que configurar |
|---|---|
| `server.cfg` (você cria) | String de conexão do banco, `steam_webApiKey`, `sv_licenseKey`, seu Steam ID no `add_principal` |
| `resources/vrp/config/Discord.lua` | Webhooks de log (`Connect`, `Disconnect`, `Deaths`, `Police` etc.) |
| `resources/[complexo]/player/client-side/core.lua` | Webhook usado pelo recurso `player` |
| `resources/[system]/smartphone/config.json` | `webhookURL` e demais webhooks do celular |
| `resources/[complexo]/megazord/shared-side/shared.lua` | `Webhook` das capturas de tela do anticheat |
| `resources/[complexo]/STORMFYAPI/config.json` | `Sound.ClientId` (SoundCloud), host, porta e dados do banco |
| `resources/[complexo]/STORMFYAPI/index.js` | Endereço fixo usado na rota de histórico. Troque pelo da sua máquina |

## Configuração enviada ao client

O manifest do vRP carrega `config/*` em `client_scripts`. **Tudo em `resources/vrp/config/` vai para o computador de cada jogador**, inclusive os webhooks de `Discord.lua`. O mesmo vale para `shared-side/`, `shared/` e qualquer arquivo em `client-side/`.

Consequência prática: qualquer jogador consegue ler um webhook colocado nesses arquivos e mandar mensagens por ele. Prefira disparar logs pelo **servidor** e mantenha os webhooks em arquivos que só o servidor carrega.

## Interfaces Tunnel e eventos de rede

`Tunnel.bindInterface` registra o evento de rede `<nome>:tunnel_req`. **Qualquer client pode chamar qualquer função de uma interface Tunnel do servidor**, com quaisquer argumentos. O mesmo vale para todo `RegisterNetEvent`/`RegisterServerEvent` do servidor. Uma checagem feita só no client não protege nada.

Ao revisar ou criar um recurso, confira em cada `function Creative.X` e em cada evento de rede do servidor:

1. `local Passport = vRP.Passport(source)` existe e é verificado.
2. A permissão é checada no **servidor** (`vRP.HasGroup`).
3. Valores numéricos são validados (`parseInt`, limites, positivos).
4. Itens e preços vêm de tabelas do servidor, nunca do client.
5. Há trava contra chamadas repetidas quando a ação dá dinheiro ou itens (vários recursos usam uma tabela `Active[Passport]`).

As listas de métodos Tunnel e eventos de cada recurso estão nas páginas de [recursos](Recursos) e em [Comandos, eventos e exports](Comandos-eventos-e-exports).

## STORMFYAPI

A API do player de música **não tem autenticação**. Deixe ela acessível só pela máquina do servidor (bind em `127.0.0.1` ou bloqueio no firewall). Se precisar expor, coloque um token compartilhado entre o `stormfy` e a API.

## Portas

Abra para a internet **só a 30120 (TCP e UDP)**.

> [!WARNING]
> O `STORMFYAPI/Ports.cmd` libera no firewall do Windows as portas 3000, 30120, 3306, 8080 e 80. **A 3306 é a do MySQL**: liberá-la expõe o seu banco à internet. Não rode esse script como está.

## Anticheat (`megazord`)

O `megazord` detecta comportamento suspeito no client e avisa o servidor. Detecção no client pode ser contornada; ela complementa, mas não substitui, a validação no servidor descrita acima.

## Código ofuscado

15 arquivos Lua são ofuscados (lista em [Limitações conhecidas](Limitações-conhecidas#código-ofuscado)), incluindo um módulo do framework e todo o servidor da `dealership`. Você não consegue revisar o que esses trechos fazem.

## Permissões

- O grupo ACE `admin` (do `server.cfg`) e o grupo vRP `Admin` são coisas separadas. Ver [Grupos e permissões](Grupos-e-permissões).
- O seed do banco torna o **passaporte 1** administrador: em banco novo, o primeiro personagem criado vira admin. Crie o seu personagem antes de abrir o servidor.

## Checklist antes de abrir o servidor

- [ ] Todos os webhooks, chaves e client IDs da tabela acima trocados pelos seus.
- [ ] `server.cfg` fora do Git; chaves reais só na máquina.
- [ ] Só a porta 30120 aberta. A 3306 fechada para a internet.
- [ ] STORMFYAPI sem acesso externo ou com autenticação.
- [ ] Passaporte 1 é o seu personagem.
- [ ] Handlers de rede dos recursos que você vai usar revisados.
