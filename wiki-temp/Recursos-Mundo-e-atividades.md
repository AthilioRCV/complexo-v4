# Mundo, atividades e mídia

Ajustes de mundo, atividades, minigames de crime, cassino, corridas, mídia e assets de mapa. Inclui o `stormfy` e a `STORMFYAPI`.

Cada item abaixo vem do manifest e de uma varredura do código legível (Lua e JS de servidor/cliente, sem bundles web). "Eventos de rede registrados" lista `RegisterNetEvent`/`RegisterServerEvent`; handlers locais (`AddEventHandler`) estão em [Eventos e exports](Comandos-eventos-e-exports). Arquivos Luraph não foram analisados.

## Índice

- [`arena`](#arena) — Arenas de combate com entrada, respawn, sequência de abates e placar.
- [`creative`](#creative) — Ajustes de mundo: peds e cenários, dano de veículo, densidade, teleportes, carregamento de IPL e Cayo Perico, bloqueio de pulo (comando `jump`).
- [`doors`](#doors) — Portas com permissão, sincronizadas por GlobalState.
- [`freecam`](#freecam) — Câmera livre (configuração em `client-side/config.
- [`heliCam`](#helicam) — Câmera de helicóptero com NUI.
- [`luckywheel`](#luckywheel) — Roda da fortuna do cassino (verificar, girar, pagar).
- [`metas`](#metas) — Arquivos de dados do jogo (weapons.
- [`plants`](#plants) — Plantações (plantar, clonar, colher), salvas no `SaveServer`.
- [`postit`](#postit) — Post-its no mundo (criar, apagar, salvar em arquivo via `vRP.
- [`races`](#races) — Corridas com circuitos, ranking e recordes (tabela `races`).
- [`robberys`](#robberys) — Roubos configurados por local (início e controle).
- [`safecrack`](#safecrack) — Minigame de arrombamento de cofre (export `safeCraking`).
- [`slotmachine`](#slotmachine) — Caça-níqueis com tabela de prêmios e multiplicadores.
- [`stormfy`](#stormfy) — Player de música ("som") em veículo e caixa de som portátil, com NUI `dist/index.
- [`STORMFYAPI`](#stormfyapi) — API Node.
- [`t3_lockpick`](#t3_lockpick) — Minigame de lockpick (export `startLockpick`).
- [`tackle`](#tackle) — Derrubar outro jogador (tackle) com sincronização no servidor.
- [`zn_letreiro_cpx`](#zn_letreiro_cpx) — Asset de mapa (letreiro) em `stream/`.

## Recursos

### `arena`

**Função observada:** Arenas de combate com entrada, respawn, sequência de abates e placar.

> **Observação:** Usa o export `survival`, que não existe no repositório.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/arena`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/arena) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@PolyZone/client.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@PolyZone/client.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `PolyZone`, `vrp` |
| Comandos | — |
| Eventos de rede registrados | `arena:Active`, `arena:Cancel`, `arena:Enter`, `arena:Exit`, `arena:Feed`, `arena:Players`, `arena:ResetStreek`, `arena:Respawn` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `arena (server)`: `CheckEnter` |
| Interfaces consumidas | `arena`, `vRP` |
| Exports consumidos | `survival`, `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `creative`

**Função observada:** Ajustes de mundo: peds e cenários, dano de veículo, densidade, teleportes, carregamento de IPL e Cayo Perico, bloqueio de pulo (comando `jump`).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/creative`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/creative) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@PolyZone/client.lua`, `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `PolyZone`, `vrp` |
| data_file | `TIMECYCLEMOD_FILE` |
| Comandos | `jump` |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `creative`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 26 |

### `doors`

**Função observada:** Portas com permissão, sincronizadas por GlobalState.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/doors`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/doors) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `/assetpacks`, `vrp` |
| Comandos | — |
| Eventos de rede registrados | `doors:Update` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `doors (server)`: `DoorsPermission` |
| Interfaces consumidas | `doors`, `taskbar`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `freecam`

**Função observada:** Câmera livre (configuração em `client-side/config.lua`).

> **Observação:** Quem aciona a câmera requer validação.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/freecam`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/freecam) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | — |
| Comandos | — |
| Eventos de rede registrados | `freecam:Active` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | `client-side/config.lua` |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `heliCam`

**Função observada:** Câmera de helicóptero com NUI.

> **Observação:** Autor declarado no manifest: `Seelvdot`. Recurso de terceiro. Dispara `heliCam:spotlight` sem handler legível.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/heliCam`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/heliCam) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, versão `0.2.0`, autor `Seelvdot` |
| Scripts client | `@vrp/lib/utils.lua`, `client-side/client.lua*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 7 |

### `luckywheel`

**Função observada:** Roda da fortuna do cassino (verificar, girar, pagar).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/luckywheel`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/luckywheel) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Vehicle.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `luckywheel:Target` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `luckywheel (server)`: `Check`, `Payment`, `Rolling`; `luckywheel (client)`: `Active`, `Start` |
| Interfaces consumidas | `luckywheel`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `metas`

**Função observada:** Arquivos de dados do jogo (weapons.meta, events.meta, relationships.dat) carregados via `data_file`.

> **Observação:** Não tem scripts de lógica.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/metas`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/metas) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `metas-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| data_file | `WEAPONINFO_FILE_PATCH` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 38 |

### `plants`

**Função observada:** Plantações (plantar, clonar, colher), salvas no `SaveServer`. Exporta `Plants`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/plants`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/plants) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `plants:Cloning`, `plants:Collect`, `plants:Informations`, `plants:New`, `plants:Remover`, `plants:Table` |
| Exports definidos | `Plants` |
| Callbacks NUI | — |
| Interface Tunnel exposta | `plants (server)`: `Informations` |
| Interfaces consumidas | `plants`, `vRP` |
| Exports consumidos | `dynamic`, `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `postit`

**Função observada:** Post-its no mundo (criar, apagar, salvar em arquivo via `vRP.Archive`).

> **Observação:** Apagar exige o grupo `Admin`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/postit`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/postit) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `postit:deletePostIts`, `postit:initPostit` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `postit (server)`: `Archive`, `deletePostIts`, `newPostIts` |
| Interfaces consumidas | `keyboard`, `postit`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | `Admin` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `races`

**Função observada:** Corridas com circuitos, ranking e recordes (tabela `races`).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/races`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/races) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Vehicle.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | `shared-side/*` |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `races (server)`: `Cancel`, `Finish`, `Ranking`, `Start` |
| Interfaces consumidas | `races`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 7 |

### `robberys`

**Função observada:** Roubos configurados por local (início e controle).

> **Observação:** Parte dos roubos também está em `inventory/server-side/robberys.lua`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/robberys`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/robberys) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `robberys:Init` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `vRP` |
| Exports consumidos | `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `safecrack`

**Função observada:** Minigame de arrombamento de cofre (export `safeCraking`).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/safecrack`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/safecrack) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | `safeCraking` |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 2 |

### `slotmachine`

**Função observada:** Caça-níqueis com tabela de prêmios e multiplicadores.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/slotmachine`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/slotmachine) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `slotmachine:Init` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `slotmachine (server)`: `Check`, `Clean`, `Payment`, `StartSlots`, `Winner`; `slotmachine (client)`: `MachineSlots`, `UpdateMachines` |
| Interfaces consumidas | `slotmachine`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `stormfy`

**Função observada:** Player de música ("som") em veículo e caixa de som portátil, com NUI `dist/index.html`. Comando e permissão em `server.config.js`.

> **Observação:** `client.lua` é ofuscado (Luraph) e `server.js` é minificado. O manifest carrega `@ThnAC/natives.lua`, recurso ausente.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/stormfy`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/stormfy) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `client.config.lua`, `client.lua` |
| Scripts server | `adapter.lua`, `server.js` |
| Scripts shared | `@ThnAC/natives.lua` |
| NUI | `dist/index.html` |
| Depende de (manifest) | `ThnAC` |
| data_file | `DLC_ITYP_REQUEST` |
| Comandos | — |
| Eventos de rede registrados | `lafy:req` |
| Exports definidos | `hasPermission` |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `vRP` |
| Exports consumidos | `nyo_modules` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | `client.lua` |
| Arquivos (sem node_modules/stream) | 9 |

### `STORMFYAPI`

**Função observada:** API Node.js (Express) que atende o `stormfy`: busca, likes, playlists, histórico e download de músicas via SoundCloud.

> **Observação:** Não é recurso FiveM (não tem `fxmanifest.lua`). Roda à parte com `node`. Ver [Integrações](Integrações).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/STORMFYAPI`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/STORMFYAPI) |
| Manifest | Não tem (não é recurso FiveM) |
| Declarações | — |
| Scripts client | — |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | — |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | `config.json` |
| Código ofuscado (runtime) | Nenhum detectado |
| `node_modules` versionado | Sim |
| Arquivos (sem node_modules/stream) | 9 |

### `t3_lockpick`

**Função observada:** Minigame de lockpick (export `startLockpick`).

> **Observação:** Autor declarado no manifest: `t3mpu5`. Recurso de terceiro.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/t3_lockpick`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/t3_lockpick) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, game `gta5`, versão `1.0.0`, autor `t3mpu5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | `config.lua` |
| NUI | `html/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | `startLockpick` |
| Callbacks NUI | `close`, `failed`, `succeed` |
| Interface Tunnel exposta | `t3_lockpick (client)`: `getResultLockpick` |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | `config.lua` |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 18 |

### `tackle`

**Função observada:** Derrubar outro jogador (tackle) com sincronização no servidor.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/tackle`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/tackle) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `tackle:Player`, `tackle:Update` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `zn_letreiro_cpx`

**Função observada:** Asset de mapa (letreiro) em `stream/`.

> **Observação:** Autor declarado no manifest: Vagner ZN. Asset de terceiro.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/zn_letreiro_cpx`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/zn_letreiro_cpx) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, versão `1.0.0`, autor `Vagner ZN <vagnerzn@vagnerzn.com.br>` |
| Scripts client | — |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | — |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 1 |

Voltar ao [índice de recursos](Recursos).
