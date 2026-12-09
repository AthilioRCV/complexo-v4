# Segurança

Pontos de segurança encontrados na auditoria. Nenhum valor sensível é reproduzido. A lista não é uma auditoria completa de todos os handlers: são os casos confirmados e os padrões que exigem revisão.

## Valores sensíveis versionados

| Arquivo | O que há | Ação recomendada |
|---|---|---|
| `server.cfg` | `add_principal` com um **Steam ID real**; string de conexão local (senha vazia) | Tirar do Git (`git rm --cached server.cfg`), manter um `server.cfg.example` com placeholders |
| `resources/[complexo]/player/client-side/core.lua` | **Webhook do Discord preenchido** em código client | Revogar o webhook no Discord e remover do arquivo. Código client é enviado a todos os jogadores |
| `resources/[system]/smartphone/config.json` | `webhookURL` **preenchido** | Revogar e mover para configuração fora do Git |
| `resources/[complexo]/STORMFYAPI/config.json` | `Sound.ClientId` (SoundCloud) **preenchido**; dados do banco | Mover para variáveis de ambiente; trocar o client ID |
| `resources/[complexo]/STORMFYAPI/index.js` | **IP externo fixo** (HTTP) usado em `/client/history` | Mover para configuração; usar HTTPS |

Um valor que já foi publicado continua no histórico do Git mesmo depois de apagado do arquivo. **Rotacione** (gere de novo) todo webhook, chave e client ID que já esteve no repositório. Para limpar o histórico, use ferramentas como `git filter-repo`, sabendo que isso reescreve os commits.

## Configuração enviada ao client

O manifest do vRP carrega `config/*` em `client_scripts`. Tudo em `resources/vrp/config/` (incluindo os webhooks de `Discord.lua`) vai para o computador de cada jogador. Não coloque segredos nessa pasta. O mesmo vale para `shared-side/` e `shared/` de qualquer recurso (ex.: `megazord/shared-side/shared.lua` tem a variável `Webhook`).

## Interfaces Tunnel e eventos de rede

`Tunnel.bindInterface` registra o evento de rede `<nome>:tunnel_req`. **Qualquer client pode chamar qualquer função de uma interface Tunnel do servidor**, com quaisquer argumentos. O mesmo vale para todo `RegisterNetEvent`/`RegisterServerEvent` do servidor.

Casos confirmados:

| Onde | Problema |
|---|---|
| `tencode/server-side/core.lua` → `Creative.sendCode(code)` | Não verifica se quem chama é da polícia (a checagem `state.Police` está só no client). Qualquer jogador pode enviar alertas para todos os policiais em serviço. Um `code` fora da tabela `codes` gera erro |
| `vrp/modules/inventory.lua` → `RegisterServerEvent("SaveServer")` | Qualquer client pode disparar o salvamento completo de `entitydata` no banco, repetidamente |

Ao revisar um recurso, confira em cada `function Creative.X` e em cada evento de rede do servidor:

1. `local Passport = vRP.Passport(source)` existe e é verificado.
2. A permissão é checada no **servidor** (`vRP.HasGroup`).
3. Valores numéricos são validados (`parseInt`, limites, positivos).
4. Itens e preços vêm de tabelas do servidor, não do client.
5. Há trava contra chamadas repetidas quando a ação dá dinheiro ou itens (vários recursos usam uma tabela `Active[Passport]`).

As listas de métodos Tunnel e eventos de cada recurso estão nas páginas de [recursos](../resources/index.md) e em [Eventos e exports](../development/events-and-exports.md).

## STORMFYAPI

- **Sem autenticação** em nenhuma rota.
- O jogador é identificado pelo cabeçalho `x-player-id`, que quem chama escolhe. Qualquer um que alcance a API pode ler ou alterar likes e playlists de outro jogador.
- `/client/download` repassa pedidos a um serviço de terceiros.
- `/client/search` monta a URL do SoundCloud sem codificar `title`.

Recomendações: deixar a API acessível só da máquina do servidor (bind em `127.0.0.1` ou firewall), ou colocar um token compartilhado entre o `stormfy` e a API.

## Portas abertas pelo Ports.cmd

`STORMFYAPI/Ports.cmd` cria regras no firewall do Windows liberando, para entrada e saída, as portas **3000, 30120, 3306, 8080 e 80** em TCP e UDP (30120 aparece duas vezes).

**A 3306 é a porta do MySQL.** Liberá-la expõe o banco à internet. Não rode esse script como está. Libere só o que precisa ficar público (30120 para o FiveM e, se for o caso, a porta da API atrás de autenticação).

## Detecção de trapaça (`megazord`)

O `megazord` faz detecção no client (eventos suspeitos, explosões, botões) e envia avisos ao servidor por `Creative.Warning`. Detecção no client pode ser contornada; não substitui validação no servidor. As capturas de tela vão para o webhook configurado em `shared-side/shared.lua` (vazio no repositório).

## Código ofuscado

15 arquivos Lua estão em Luraph (lista em [Limitações](../reference/known-limitations.md#código-ofuscado)), incluindo um módulo do framework e todo o servidor da `dealership`. Código ofuscado roda no seu servidor sem que você possa revisar o que ele faz. Avalie a origem antes de usar em produção.

## Permissões

- O grupo ACE `admin` (server.cfg) e o grupo vRP `Admin` são separados. Ver [Grupos e permissões](../configuration/groups-and-permissions.md).
- O seed de `entitydata` torna o **passaporte 1** administrador. Em um banco novo, o primeiro personagem criado vira admin.
- `al`/`unal` dependem de uma query não encontrada em código legível (`accounts/updateWhitelist`).

## Checklist antes de abrir o servidor

- [ ] Webhooks e client IDs versionados revogados e trocados.
- [ ] `server.cfg` fora do Git; `steam_webApiKey` e `sv_licenseKey` reais só na máquina.
- [ ] Porta 3306 fechada para a internet.
- [ ] STORMFYAPI sem acesso externo ou com autenticação.
- [ ] Passaporte 1 confirmado como administrador correto.
- [ ] Handlers de rede dos recursos que você vai usar revisados.
