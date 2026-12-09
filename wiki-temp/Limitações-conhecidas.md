# Limitações conhecidas

O que não pôde ser confirmado lendo o código, o que falta no repositório e as inconsistências encontradas. Cada item traz o arquivo de origem.

## Código ofuscado

Arquivos com o cabeçalho `-- This file was generated using Luraph Obfuscator`:

| Recurso | Arquivo |
|---|---|
| `vrp` | `modules/player.lua` (Luraph v13.6.7) |
| `dealership` | `server-side/core.lua`, `client-side/classes/camera_manager.lua`, `functions.lua`, `vehicle_manager.lua`, `nui_manager.lua` |
| `hud` | `server-side/core.lua`, `wanted.lua`, `vehicle.lua`, `nitro.lua`, `reposed.lua`; `client-side/client.lua`, `scuba.lua` |
| `inventory` | `client-side/notifyitens.lua` |
| `stormfy` | `client.lua` |

Total: **15 arquivos Lua**. Também não são legíveis como código-fonte: `stormfy/server.js` (minificado), `smartphone/server.js` (bundle de ~200 KB) e os bundles web listados em [NUI](NUI#bundles-minificados).

Consequências:

- 20 funções de servidor e 3 de client listadas no `exports.lua` não aparecem no código legível (ver [API](Referência-da-API-vRP#listadas-no-exportslua-mas-não-encontradas-no-código-legível)).
- O evento `Connect`, que coloca o jogador em serviço nos grupos dele (`groups.lua`), não é disparado em código legível.
- Os handlers de `Notify`, `Progress` e de vários eventos `hud:*` não foram encontrados.
- A lógica da concessionária e da HUD não pode ser documentada.

## Dependências ausentes

| Referência | Onde aparece | Tipo |
|---|---|---|
| `artifacts/` | `server.bat`, `.gitignore` | FXServer |
| `survival` | `vrp/modules/vrp.lua` (Tunnel), `arena`, `target` (exports) | Recurso |
| `ThnAC` | manifest do `stormfy` (`@ThnAC/natives.lua`); comentado no `xsound` | Recurso |
| `helicrash` | `chest`, `inventory` (exports) | Recurso |
| `logs` | `inventory` (export) | Recurso |
| `nyo_modules` | `stormfy/adapter.lua` (alternativa ao vRP, só se o vRP não estiver ativo) | Recurso opcional |
| Tabela `prison` | `police/server-side/core.lua` | Banco |

O `admin` também pede `Tunnel.getInterface` para `VRP`, `vrp` e `animacoes`. `VRP` e `vrp` diferem de `vRP` só pela caixa, e `animacoes` não expõe interface Tunnel. **Requer validação.**

`smartphone` contém referências a `GHMattiMySQL`, `mysql-async`, `haze_mysql`, `saltychat` e `pd-inventory`. São adaptadores opcionais do bundle para outros ambientes e não indicam dependência deste servidor. **Inferência.**

## Banco de dados

- Dois schemas diferentes (`database/complexo.sql` e `resources/vrp/lib/db.sql`); nenhum cobre todo o código. Ver [Schema](Schema-do-banco).
- Colunas e tabelas usadas e não criadas: `characters.serial`, `characters.medicplan`, `accounts.spotify`, `accounts.priority`, `organizations.spotify` e a tabela `prison`.
- Queries chamadas e não preparadas em código legível: `accounts/updateWhitelist` (`admin`: `al`, `unal`), `characters/updateSex` (`barbershop`), `vehicles/updateVehiclesTaxHalf` (`garages`).
- Os dois SQLs principais começam cada tabela com `DROP TABLE IF EXISTS`.
- O seed de baús difere: `Police`/`Paramedic` em um, `Policia`/`Paramedico` no outro.

## Fila e campo priority

`vrp/modules/queue.lua`:

1. `isPriority` lê `infoAccount["priority"]`, mas `accounts` não tem a coluna em nenhum SQL e nenhuma migração foi encontrada. Para uma conta existente, o valor fica `nil`.
2. Em `checkTimeOuts`, entradas da fila com `data.priority == nil` são removidas com a mensagem de erro. Quando há fila de espera, um jogador com conta já criada pode ser removido. Quando não há fila, `notFull(true)` conecta o jogador antes da verificação, e o problema não aparece. **Inferência a partir do código; requer teste.**
3. As linhas 340–341 chamam `RemoveFromQueue(ids)` e `RemoveFromConnecting(ids)`, funções que não existem (os nomes definidos são `removeQueue` e `removeConnect`).
4. Três limites de jogadores: `sv_maxclients` (efetivo), `local maxPlayers = 1024` (fila) e `Queue.Max = 2048` em `Global.lua` (não usado, porque `queue.lua` declara uma tabela `local Queue` própria).
5. O texto da fila diz "Bahamas Network", enquanto o resto da base usa "Complexo".

## BaseMode

`Global.lua` define `BaseMode = "steam"`. Ele decide o identificador salvo como `license` em `accounts`, `characters` e `banneds` (ver [Configuração global](Configuração-global-do-vRP#basemode-e-identificadores)). A fila exige Steam de qualquer forma (`steamRunning`). Trocar o modo sem migrar o banco desvincula todas as contas.

## Inconsistências de código

| Onde | O quê |
|---|---|
| `radial/server-side/core.lua` | Idêntico ao de `dynamic`, incluindo `Tunnel.bindInterface("dynamic", ...)`. Com os dois ativos, a interface é registrada duas vezes |
| `admin/server-side/core.lua` | `spectate` registrado duas vezes; `HasGroup(Passport,"Admin",1 or 2 or 3 or 4 or 5)` em `al` equivale a nível 1 |
| `vrp/modules/groups.lua` | Promoção pode levar o nível a 0 (fora da hierarquia) |
| `Groups.lua` | `Creator` com salário `{ 1, 1500 }` (nível 1 recebe 1) |
| Grupos verificados e não definidos | `Bennys`, `Bombeiro`, `Customs`, `Paramedico`, `setPolice`, `Mechanic` (`ClientState`), `perm.som` (`stormfy`) |
| Logs do Discord | Chave `Admin` (27 usos) não existe em `Discords`; `discordLogs` sem handler |
| `player/client-side/core.lua` | Redefine o handler `Discord` no client, onde `PerformHttpRequest` não é nativa |
| `xsound` | Dispara `esx:getSharedObject` (evento do ESX) |
| `notebook` | O nome sugere caderno; o código altera o handling do veículo |
| `stormfy/server.config.js` | Comentários de alcance não batem com os valores |
| `STORMFYAPI/index.js` | `GET /client/playlists` registrada duas vezes |
| `Global.lua` | Variáveis sem leitor legível: `CombatLogMinutes`, `SpawnCoords`, `WipeBackpackDeath`, `CleanDeathInventory`, `ConsumeHunger`, `ConsumeThirst`, `CooldownHungerThrist` |
| `bank` / `exports.lua` | O `exports.lua` lista `AddFines`, `Fines` e `Dependents` como exports do `bank`; não há `exports(...)` com esses nomes no código legível |

A lista de eventos disparados sem handler no código legível está em [Eventos e exports](Comandos-eventos-e-exports#eventos-disparados-sem-handler-no-código-legível).

## Nomenclatura

O nome do projeto muda conforme o arquivo: o README usa "CPX ATO 3"; `Global.lua` (`ServerName`) usa "Complexo - Ato 2"; o `exports.lua` usa "Complexo - Ato 2 - Storm Network" e chama a seção do banco de "Creative Network - Bank"; o texto da fila em `modules/queue.lua` diz "Bahamas Network". Para padronizar o nome dentro do jogo, edite `ServerName` em `Global.lua` e a mensagem em `queue.lua`.

## Repositório

- `STORMFYAPI/node_modules` está versionado (~8 MB).
- `vehmenu/web-side.zip` está versionado ao lado da pasta `web-side/`.
- `exports.lua` é Markdown com extensão `.lua`. Ele não é carregado por nenhum manifest; serve só como índice.
- Não há matriz de versões testadas do FXServer, banco ou Node.js.

## Limites desta documentação

- Busca por padrões (`RegisterCommand`, `RegisterNetEvent`, `exports(...)` etc.) só encontra nomes **literais**. Nomes montados em tempo de execução não aparecem nas listas.
- A função de cada recurso foi descrita a partir de nomes de funções, callbacks, interfaces Tunnel, seções do código e leitura pontual. Fluxos completos de jogo **não foram testados** em servidor.
- Bundles minificados, `node_modules` e assets não foram lidos linha a linha.
