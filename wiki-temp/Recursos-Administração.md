# Administração e gestão

Ferramentas de administração, gestão de organizações e detecção de trapaça.

Cada item abaixo vem do manifest e de uma varredura do código legível (Lua e JS de servidor/cliente, sem bundles web). "Eventos de rede registrados" lista `RegisterNetEvent`/`RegisterServerEvent`; handlers locais (`AddEventHandler`) estão em [Eventos e exports](Comandos-eventos-e-exports). Arquivos Luraph não foram analisados.

## Índice

- [`admin`](#admin) — Comandos de administração: itens, grupos, ban/kick, whitelist, teleporte, noclip, spectate, god, limpar área, tuning, anúncio, salvar banco e outros.
- [`megazord`](#megazord) — Detecção no client: eventos suspeitos, explosões, bloqueio de botões e captura de tela enviada a webhook (`screenshot`).
- [`painel`](#painel) — Painel de organização (comando `painel`): convidar, promover, rebaixar, demitir, banco da organização, compras.

## Níveis exigidos pelos comandos do `admin`

`vRP.HasGroup(Passport, "Admin", Nível)` aceita o jogador quando o índice dele na hierarquia é **menor ou igual** ao nível pedido. A hierarquia do grupo `Admin` em `Groups.lua` é `{ "Administrador", "Moderador", "Suporte" }`, então:

| Nível no código | Quem passa |
|---|---|
| `1` | Administrador |
| `2` | Administrador e Moderador |
| sem nível | Administrador, Moderador e Suporte |

| Exige | Comandos (em `admin/server-side/core.lua`) |
|---|---|
| Nível 1 | `addcar`, `remcar`, `ugroups`, `admindebug`, `clearinv`, `clearchest`, `addgem`, `remgem`, `blips`, `god`, `fome`, `goda`, `item`, `item2`, `delete`, `nc`, `kick`, `ban`, `unban`, `al`, `unal`, `tpcds`, `cds`, `group`, `ungroup`, `tptome`, `tpto`, `tpway`, `hash`, `tuning`, `fix`, `players`, `id`, `source`, `announce`, `kickall`, `save`, `itemall` |
| Nível 2 | `flash`, `limpararea` |
| Qualquer nível de Admin | `spectate`, `quake` |
| Só console do servidor | `console` (exige `source == 0`) |
| Sem checagem de Admin | `limbo` (só funciona com vida ≤ 100) |

A verificação foi feita lendo o início do corpo de cada `RegisterCommand`. `spectate` aparece duas vezes no arquivo; vale a última definição carregada.

## Recursos

### `admin`

**Função observada:** Comandos de administração: itens, grupos, ban/kick, whitelist, teleporte, noclip, spectate, god, limpar área, tuning, anúncio, salvar banco e outros. A tabela de níveis exigidos está [no início desta página](#níveis-exigidos-pelos-comandos-do-admin).

> **Observação:** `console` só funciona no console do servidor (source 0); `limbo` é para o jogador morto (não exige Admin); `spectate` é registrado duas vezes no mesmo arquivo.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/admin`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/admin) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | `addcar`, `addgem`, `admindebug`, `al`, `announce`, `ban`, `blips`, `cds`, `clearchest`, `clearinv`, `console`, `delete`, `fix`, `flash`, `fome`, `god`, `goda`, `group`, `hash`, `id`, `item`, `item2`, `itemall`, `kick`, `kickall`, `limbo`, `limpararea`, `nc`, `players`, `quake`, `remcar`, `remgem`, `save`, `source`, `spectate`, `tpcds`, `tpto`, `tptome`, `tpway`, `tuning`, `ugroups`, `unal`, `unban`, `ungroup` |
| Eventos de rede registrados | `ToggleDebug`, `admin:Coords`, `admin:DebugToggle`, `admin:Flash`, `admin:KickAll`, `admin:initSpectate`, `admin:resetSpectate`, `admin:vehicleTuning` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `admin (server)`: `RaceConfig`, `buttonTxt`; `admin (client)`: `Limparea`, `teleportLimbo`, `teleportWay` |
| Interfaces consumidas | `VRP`, `admin`, `animacoes`, `keyboard`, `skinshop`, `vRP`, `vrp` |
| Exports consumidos | — |
| Grupos verificados | `Admin` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `megazord`

**Função observada:** Detecção no client: eventos suspeitos, explosões, bloqueio de botões e captura de tela enviada a webhook (`screenshot`).

> **Observação:** O webhook fica em `shared-side/shared.lua` (vazio no repositório).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/megazord`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/megazord) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | `shared-side/*` |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `HCheat:TempDisableDetection`, `megazord:Screenshot`, `yourweapons` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `megazord (server)`: `Warning` |
| Interfaces consumidas | `megazord`, `vRP` |
| Exports consumidos | `inventory`, `screenshot` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 4 |

### `painel`

**Função observada:** Painel de organização (comando `painel`): convidar, promover, rebaixar, demitir, banco da organização, compras.

> **Observação:** Usa as tabelas `organizations` e `org_transactions` (só existem em `lib/db.sql`) e `painel` (só existe em `database/complexo.sql`).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/painel`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/painel) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | `shared-side/*` |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `painel` |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | `bank`, `buy`, `close`, `demote`, `deposit`, `dismiss`, `invite`, `promote`, `withdraw` |
| Interface Tunnel exposta | `painel (server)`: `Buy`, `ClosePainel`, `Deposit`, `Dismiss`, `Hierarchy`, `Invite`, `Transactions`, `Withdraw`; `painel (client)`: `Open` |
| Interfaces consumidas | `painel`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | `painel/Add`, `painel/List` |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 8 |

Voltar ao [índice de recursos](Recursos).
