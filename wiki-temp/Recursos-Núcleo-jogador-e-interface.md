# Núcleo, jogador e interface

Recursos que formam a experiência básica do personagem: criação e spawn, HUD, inventário, chat, menus, minigames reutilizáveis e lojas de aparência.

Cada item abaixo vem do manifest e de uma varredura do código legível (Lua e JS de servidor/cliente, sem bundles web). "Eventos de rede registrados" lista `RegisterNetEvent`/`RegisterServerEvent`; handlers locais (`AddEventHandler`) estão em [Eventos e exports](Comandos-eventos-e-exports). Arquivos Luraph não foram analisados.

## Índice

- [`animacoes`](#animacoes) — Animações e emotes, uso de binóculos e animação de tratamento.
- [`barbershop`](#barbershop) — Barbearia/aparência facial com NUI.
- [`chat`](#chat) — Chat do servidor com NUI, sugestões de comandos e comando `chat`/`openChat`.
- [`device`](#device) — Minigame NUI com tempo (padrão de 30 s) exposto pelo export e pela interface Tunnel `Device`.
- [`dynamic`](#dynamic) — Menu dinâmico de ações: exports `AddButton`, `SubMenu` e `openMenu`; comandos `globalFunctions` e `emergencyFunctions`; anúncio de emergência.
- [`hoverfy`](#hoverfy) — Dicas de interação por zona (`hoverfy:insert`).
- [`hud`](#hud) — HUD do jogador.
- [`initial`](#initial) — Tela inicial com NUI (`Save`) e função `VehicleInitial`, que insere um veículo temporário para o personagem (aluguel de 3 dias) usando a query `vehicles/temporaryVehicles`.
- [`inventory`](#inventory) — Inventário e itens: abrir/usar/enviar/soltar/pegar itens, drops, porta-malas, carregar com corda, drogas e efeitos, desmanche, pacotes, roubos (bancos, Fleeca, lojas), carro-forte e eletricidade.
- [`keyboard`](#keyboard) — Caixas de entrada de texto via NUI, usadas por outros recursos pela interface Tunnel `keyboard` (`keySingle`, `keyDouble`, `keyTertiary`, `keyArea`, `keyCopy`, `keyWord`).
- [`loading`](#loading) — Tela de carregamento (`loadscreen` com desligamento manual).
- [`memory`](#memory) — Minigame de memória via NUI (export/Tunnel `Memory`).
- [`notebook`](#notebook) — Menu NUI que lê e grava parâmetros de handling do veículo (`fInitialDriveForce`, `fTractionCurveLateral` e outros).
- [`notifycall`](#notifycall) — Central de chamados: recebe `NotifyPush` (chamado com coordenadas), cria blip temporário e lista os chamados na NUI (tecla F2, comando `enterNotifys`), com waypoint e ligação.
- [`player`](#player) — Comandos e ações do personagem: `/me`, `/e`, `/e2`, `/e3`, `/911`, `/112`, `/cr`, `/fps`, `/ancorar`; carregar jogador, algemas, disparos (`shotsFired`), roupas e presets, porta-malas, lixeiras e mochila.
- [`radial`](#radial) — Menu radial (`+radial_menu`/`-radial_menu`) com NUI `web-side/ui.
- [`request`](#request) — Pedidos de confirmação com as teclas Y/U.
- [`showme`](#showme) — Exibição de texto 3D sobre o personagem (`showme:pressMe`/`showme:removeMe`), usado pelo `/me`.
- [`skinshop`](#skinshop) — Loja de roupas com NUI (setup, atualizar, salvar, resetar, girar).
- [`spawn`](#spawn) — Seleção e criação de personagem: lista personagens, cria personagem, escolhe e conclui o spawn (`Characters`, `NewCharacter`, `CharacterChosen`, `FinshSpawn`).
- [`target`](#target) — Mira de interação (`+entityTarget`) com zonas e modelos (`AddBoxZone`, `AddCircleZone`, `AddTargetModel`, `RemCircleZone`, `LabelText`).
- [`taskbar`](#taskbar) — Minigame de barra de tempo (export `Task`), usado como teste de habilidade.
- [`tattooshop`](#tattooshop) — Estúdio de tatuagem com NUI e câmera.

## Recursos

### `animacoes`

**Função observada:** Animações e emotes, uso de binóculos e animação de tratamento.

> **Observação:** Dispara `Notify` e `Progress`, cujos handlers não estão no código legível.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/animacoes`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/animacoes) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `binoculos`, `camera`, `emotes`, `useBinoculos`, `useCamera` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `inventory`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 2 |

### `barbershop`

**Função observada:** Barbearia/aparência facial com NUI. Exporta `Apply`, `Update`, `UpdateFace`, `UpdateHead` e `UpdateSkin`. Comando `admbarbershop`.

> **Observação:** O JS da NUI é minificado.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/barbershop`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/barbershop) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, game `gta5`, `lua54` |
| Scripts client | `client-side/*` |
| Scripts server | `server-side/*` |
| Scripts shared | `@vrp/lib/utils.lua`, `@vrp/lib/Tunnel.lua`, `@vrp/lib/Proxy.lua`, `config.lua` |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `admbarbershop` |
| Eventos de rede registrados | `barbershop:Apply`, `barbershop:Debug`, `syncarea` |
| Exports definidos | `Apply`, `Update`, `UpdateFace`, `UpdateHead`, `UpdateSkin` |
| Callbacks NUI | `closeMenu`, `getMaxDrawables`, `rotate`, `rotatePed`, `updateBarbershopAttribute` |
| Interface Tunnel exposta | `barbershop (server)`: `ChangeSkin`, `CheckWanted`, `Update` |
| Interfaces consumidas | `barbershop`, `vRP` |
| Exports consumidos | `hud` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Bundle web minificado | `web-side/js/index.js` |
| Arquivos (sem node_modules/stream) | 53 |

### `chat`

**Função observada:** Chat do servidor com NUI, sugestões de comandos e comando `chat`/`openChat`. Exporta `statusChat`.

> **Observação:** O bundle JS da NUI é minificado.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/chat`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/chat) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, game `gta5`, `lua54` |
| Scripts client | `suggestions.lua`, `cl_chat.lua` |
| Scripts server | `sv_chat.lua` |
| Scripts shared | `@vrp/lib/Utils.lua`, `@vrp/lib/Tunnel.lua`, `@vrp/lib/Proxy.lua` |
| NUI | `html/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `chat`, `openChat` |
| Eventos de rede registrados | `__cfx_internal:commandFallback`, `__cfx_internal:serverPrint`, `chat:addMessage`, `chat:addSuggestion`, `chat:clear`, `chat:clearSuggestions`, `chat:messageEntered`, `chatLB`, `chatME`, `chatMessage` |
| Exports definidos | `statusChat` |
| Callbacks NUI | `chatResult`, `loaded` |
| Interface Tunnel exposta | `chat (client)`: `statusChat` |
| Interfaces consumidas | `chat`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Bundle web minificado | `html/js/index.js` |
| Arquivos (sem node_modules/stream) | 9 |

### `device`

**Função observada:** Minigame NUI com tempo (padrão de 30 s) exposto pelo export e pela interface Tunnel `Device`.

> **Observação:** O tipo de minigame (visual) requer validação.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/device`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/device) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | `Device` |
| Callbacks NUI | `Close`, `Success` |
| Interface Tunnel exposta | `device (client)`: `Device` |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 5 |

### `dynamic`

**Função observada:** Menu dinâmico de ações: exports `AddButton`, `SubMenu` e `openMenu`; comandos `globalFunctions` e `emergencyFunctions`; anúncio de emergência.

> **Observação:** Ver nota em `radial`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/dynamic`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/dynamic) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@PolyZone/client.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `PolyZone`, `vrp` |
| Comandos | `emergencyFunctions`, `globalFunctions` |
| Eventos de rede registrados | `dynamic:EmergencyAnnounce`, `dynamic:animalFunctions`, `dynamic:animalSpawn`, `dynamic:closeSystem` |
| Exports definidos | `AddButton`, `SubMenu`, `openMenu` |
| Callbacks NUI | `clicked`, `close` |
| Interface Tunnel exposta | `dynamic (server)`: `Exclusivas`, `Experience` |
| Interfaces consumidas | `dynamic`, `keyboard`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | `Paramedic`, `Police` |
| Queries preparadas aqui | — |
| Arquivos de configuração | `shared/cfg.lua` |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 16 |

### `hoverfy`

**Função observada:** Dicas de interação por zona (`hoverfy:insert`).

> **Observação:** A forma exata de exibição requer validação visual.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/hoverfy`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/hoverfy) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `hoverfy:Insert` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `hud`

**Função observada:** HUD do jogador. O único arquivo legível é `client-side/death.lua` (morte, contagem para respawn, revive). Exporta `Revive`.

> **Observação:** 7 arquivos Luraph (client e server). O conteúdo da HUD não pode ser documentado.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/hud`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/hud) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `survival:DeathLogin` |
| Exports definidos | `Revive` |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | `pma-voice` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | `client-side/config.lua` |
| Código ofuscado (runtime) | `server-side/reposed.lua`, `server-side/nitro.lua`, `server-side/vehicle.lua`, `server-side/wanted.lua`, `server-side/core.lua`, `client-side/scuba.lua`, `client-side/client.lua` |
| Arquivos (sem node_modules/stream) | 44 |

### `initial`

**Função observada:** Tela inicial com NUI (`Save`) e função `VehicleInitial`, que insere um veículo temporário para o personagem (aluguel de 3 dias) usando a query `vehicles/temporaryVehicles`.

> **Observação:** A query usa a coluna `vehicles.temporary`, que existe em `database/complexo.sql` e não existe em `resources/vrp/lib/db.sql`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/initial`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/initial) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `@vrp/config/Vehicle.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `initial:Client` |
| Exports definidos | — |
| Callbacks NUI | `Save` |
| Interface Tunnel exposta | `initial (server)`: `VehicleInitial` |
| Interfaces consumidas | `initial`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | `vehicles/temporaryVehicles` |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 10 |

### `inventory`

**Função observada:** Inventário e itens: abrir/usar/enviar/soltar/pegar itens, drops, porta-malas, carregar com corda, drogas e efeitos, desmanche, pacotes, roubos (bancos, Fleeca, lojas), carro-forte e eletricidade.

> **Observação:** `client-side/notifyitens.lua` é ofuscado (Luraph). Usa os exports `helicrash` e `logs`, que não existem no repositório.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/inventory`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/inventory) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/config/Vehicle.lua`, `@vrp/config/Item.lua`, `@PolyZone/client.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Vehicle.lua`, `@vrp/config/Item.lua`, `@vrp/config/Global.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `PolyZone`, `vrp` |
| Comandos | `+shortcuts`, `-shortcuts`, `moc` |
| Eventos de rede registrados | `Cocaine`, `Crack`, `Drunk`, `Energetic`, `Heroin`, `Joint`, `Lean`, `Metadone`, `Methamphetamine`, `Oxycontin`, `drops:Adicionar`, `drops:Remover`, `inspect:Open`, `inventory:Cancel`, `inventory:Carry`, `inventory:CarryDetach`, `inventory:CleanWeapons`, `inventory:Close`, `inventory:Drink`, `inventory:DrugsBlips`, `inventory:Electricity`, `inventory:Firecracker`, `inventory:Robberys`, `inventory:SendLetter`, `inventory:ServerCarry`, `inventory:Slot`, `inventory:StealTrunk`, `inventory:Stockade`, `inventory:Update`, `inventory:applyCondom`, `inventory:applyPlate`, `inventory:blockButtons`, `inventory:clearWeapons`, `inventory:explodeTyres`, `inventory:parachuteColors`, `inventory:preventWeapon`, `inventory:repairAdmin`, `inventory:updateInterfaceAchievements`, `inventory:verifyWeapon`, `player:RollVehicle` … (+5) |
| Exports definidos | `Buffs`, `CleanWeapons`, `DropsServer`, `Weapons`, `blockInvents`, `returnWeapon`, `useItem` |
| Callbacks NUI | `dropItem`, `functionCraft`, `invClose`, `invError`, `openCrafting`, `pickupItem`, `sendItem`, `updateSlot`, `useItem` |
| Interface Tunnel exposta | `inventory (server)`: `Animals`, `Cancel`, `CheckDrugs`, `DeliverPackage`, `Dismantle`, `DropServer`, `Drops`, `Evidence`, `Experience`, `GenerateObjects`, `Loot`, `MakePackage`, `MakeProducts`, `PaymentDrugs`, `Permissions`, `Pickup`, `PreventWeapons`, `RegistersPay`, `RegistersTimers`, `RemoveItem`, `RemoveTyres`, `SendItem`, `ShotsFired`, `StealPeds`, `StealTrunk`, `Store`, `StoreObjects`, `Take`, `UseItem`, `VerificarArma`, `VerifyObjects`, `checkInventory`, `dropWeapons`, `openStackChest`, `removeThrowing`, `requestCrafting`, `requestInventory`, `resetInspect`, `storeItem`, `takeItem` |
| Interfaces consumidas | `deliver`, `garages`, `inventory`, `keyboard`, `memory`, `paramedic`, `player`, `t3_lockpick`, `taskbar`, `vRP` |
| Exports consumidos | `garages`, `helicrash`, `hud`, `logs`, `player`, `propertys`, `target`, `vrp` |
| Grupos verificados | `Bennys`, `Paramedic`, `Police`, `Premium` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | `client-side/notifyitens.lua` |
| Arquivos (sem node_modules/stream) | 43 |

### `keyboard`

**Função observada:** Caixas de entrada de texto via NUI, usadas por outros recursos pela interface Tunnel `keyboard` (`keySingle`, `keyDouble`, `keyTertiary`, `keyArea`, `keyCopy`, `keyWord`).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/keyboard`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/keyboard) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | `failure`, `success` |
| Interface Tunnel exposta | `keyboard (client)`: `keyArea`, `keyCopy`, `keyDouble`, `keySingle`, `keyTertiary`, `keyWord` |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 5 |

### `loading`

**Função observada:** Tela de carregamento (`loadscreen` com desligamento manual).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/loading`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/loading) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `loadscreen: web-side/index.html` |
| Depende de (manifest) | — |
| Comandos | — |
| Eventos de rede registrados | `onClientResourceStart` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 5 |

### `memory`

**Função observada:** Minigame de memória via NUI (export/Tunnel `Memory`).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/memory`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/memory) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | `Memory` |
| Callbacks NUI | `Close`, `Success` |
| Interface Tunnel exposta | `memory (client)`: `Memory` |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 7 |

### `notebook`

**Função observada:** Menu NUI que lê e grava parâmetros de handling do veículo (`fInitialDriveForce`, `fTractionCurveLateral` e outros).

> **Observação:** O nome sugere caderno, mas o código altera o handling do veículo.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/notebook`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/notebook) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `notebook:openSystem` |
| Exports definidos | — |
| Callbacks NUI | `save`, `togglemenu` |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 5 |

### `notifycall`

**Função observada:** Central de chamados: recebe `NotifyPush` (chamado com coordenadas), cria blip temporário e lista os chamados na NUI (tecla F2, comando `enterNotifys`), com waypoint e ligação.

> **Observação:** Não trata o evento `Notify` (notificação simples), cujo handler não está no código legível.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/notifycall`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/notifycall) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `/assetpacks`, `vrp` |
| Comandos | `enterNotifys` |
| Eventos de rede registrados | `NotifyPush` |
| Exports definidos | — |
| Callbacks NUI | `Phone`, `Waypoint`, `focusOff`, `focusOn` |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | `smartphone` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 5 |

### `player`

**Função observada:** Comandos e ações do personagem: `/me`, `/e`, `/e2`, `/e3`, `/911`, `/112`, `/cr`, `/fps`, `/ancorar`; carregar jogador, algemas, disparos (`shotsFired`), roupas e presets, porta-malas, lixeiras e mochila.

> **Observação:** O client-side contém uma URL de webhook do Discord em texto puro (valor não reproduzido). Ver [Segurança](Segurança).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/player`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/player) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@PolyZone/client.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `PolyZone`, `vrp` |
| Comandos | `112`, `911`, `ancorar`, `cr`, `e`, `e2`, `e3`, `fps`, `me` |
| Eventos de rede registrados | `cleanEffectDrugs`, `player:Charge`, `player:Commands`, `player:Death`, `player:Doors`, `player:DuiTable`, `player:DuiUpdate`, `player:Megaphone`, `player:MushroomTea`, `player:Outfit`, `player:Preset`, `player:Relationship`, `player:Residuals`, `player:Stress`, `player:Texture`, `player:Yoga`, `player:carryPlayer`, `player:checkShoes`, `player:checkTrash`, `player:checkTrunk`, `player:cvFunctions`, `player:enterTrash`, `player:enterTrunk`, `player:inBennys`, `player:playerCarry`, `player:ropeCarry`, `player:seatPlayer`, `player:syncDoors`, `player:syncDoorsOptions`, `player:syncHoodOptions`, `player:syncWins`, `player:winsFunctions`, `resetEnergetic`, `setCocaine`, `setDrunkTime`, `setEnergetic`, `setMeth` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `player (server)`: `Bikepack`, `shotsFired`; `player (client)`: `checkSoap`, `putVehicle`, `removeVehicle` |
| Interfaces consumidas | `keyboard`, `player`, `skinshop`, `vRP` |
| Exports consumidos | `hud`, `target` |
| Grupos verificados | `Admin`, `Emergency`, `Paramedic`, `Police` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `radial`

**Função observada:** Menu radial (`+radial_menu`/`-radial_menu`) com NUI `web-side/ui.html`. Exporta `AddOption`.

> **Observação:** `server-side/core.lua` é idêntico ao do recurso `dynamic` e também chama `Tunnel.bindInterface("dynamic", ...)`. Com os dois ativos, a interface `dynamic` é registrada duas vezes. Não confirmado.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/radial`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/radial) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, game `gta5`, `lua54` |
| Scripts client | `client-side/*` |
| Scripts server | `server-side/*` |
| Scripts shared | `@vrp/lib/utils.lua`, `@vrp/lib/Proxy.lua`, `@vrp/lib/Tunnel.lua`, `shared/cfg.lua` |
| NUI | `web-side/ui.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `+radial_menu`, `-radial_menu` |
| Eventos de rede registrados | `dynamic:EmergencyAnnounce` |
| Exports definidos | `AddOption` |
| Callbacks NUI | `close`, `triggerAction` |
| Interface Tunnel exposta | `dynamic (server)`: `Exclusivas`, `Experience` |
| Interfaces consumidas | `dynamic`, `keyboard`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | `Paramedic`, `Police` |
| Queries preparadas aqui | — |
| Arquivos de configuração | `shared/cfg.lua` |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 31 |

### `request`

**Função observada:** Pedidos de confirmação com as teclas Y/U. É o backend de `vRP.Request`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/request`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/request) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `U`, `Y` |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | `Failure`, `Sucess` |
| Interface Tunnel exposta | `request (client)`: `Function` |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 5 |

### `showme`

**Função observada:** Exibição de texto 3D sobre o personagem (`showme:pressMe`/`showme:removeMe`), usado pelo `/me`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/showme`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/showme) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `showme:pressMe`, `showme:removeMe` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 11 |

### `skinshop`

**Função observada:** Loja de roupas com NUI (setup, atualizar, salvar, resetar, girar). Exporta `Apply`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/skinshop`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/skinshop) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `skinshop:Apply`, `skinshop:Open`, `skinshop:Remove`, `skinshop:setArms`, `skinshop:setGlasses`, `skinshop:setHat`, `skinshop:setMask`, `skinshop:setPants`, `skinshop:setShirt`, `skinshop:setShoes`, `skinshop:setTorso`, `skinshop:setVest`, `updateRoupas` |
| Exports definidos | `Apply` |
| Callbacks NUI | `Reset`, `Rotate`, `Save`, `Setup`, `update` |
| Interface Tunnel exposta | `skinshop (server)`: `Update`, `Verify`; `skinshop (client)`: `Customization`, `checkShoes`, `getCustomization` |
| Interfaces consumidas | `skinshop`, `vRP` |
| Exports consumidos | `hud` |
| Grupos verificados | `Police` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 11 |

### `spawn`

**Função observada:** Seleção e criação de personagem: lista personagens, cria personagem, escolhe e conclui o spawn (`Characters`, `NewCharacter`, `CharacterChosen`, `FinshSpawn`). Registra o comando `spawn`.

> **Observação:** Dispara `initial:Open` e `barbershop:Open`, que não têm handler no código legível.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/spawn`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/spawn) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `spawn` |
| Eventos de rede registrados | `spawn:Increment`, `spawn:Opened`, `spawn:justSpawn` |
| Exports definidos | — |
| Callbacks NUI | `CharacterChosen`, `Chosen`, `NewCharacter`, `Spawn`, `SwitchCharacter` |
| Interface Tunnel exposta | `spawn (server)`: `CharacterChosen`, `Characters`, `FinshSpawn`, `NewCharacter` |
| Interfaces consumidas | `spawn`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Bundle web minificado | `web-side/js/chunk-vendors.b0e23be4.js` |
| Arquivos (sem node_modules/stream) | 31 |

### `target`

**Função observada:** Mira de interação (`+entityTarget`) com zonas e modelos (`AddBoxZone`, `AddCircleZone`, `AddTargetModel`, `RemCircleZone`, `LabelText`). Inclui macas e tratamento, cadeiras, desmanche, reboque e abastecimento.

> **Observação:** Usa o export `survival`, que não existe no repositório.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/target`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/target) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `@vrp/config/Native.lua`, `@vrp/config/Vehicle.lua`, `@PolyZone/client.lua`, `@PolyZone/BoxZone.lua`, `@PolyZone/EntityZone.lua`, `@PolyZone/CircleZone.lua`, `@PolyZone/ComboZone.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Global.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `PolyZone`, `vrp` |
| Comandos | `+entityTarget`, `-entityTarget` |
| Eventos de rede registrados | `hup:phoneObject`, `target:BedDeitar`, `target:BedDestroy`, `target:BedPickup`, `target:CallWorks`, `target:Debug`, `target:Dismantles`, `target:PutBed`, `target:RollVehicle`, `target:SitChair`, `target:StartTreatment`, `target:Treatment`, `target:UpBed`, `target:UpChair`, `target:animDeitar` |
| Exports definidos | `AddBoxZone`, `AddCircleZone`, `AddTargetModel`, `LabelText`, `RemCircleZone` |
| Callbacks NUI | `closeTarget`, `selectTarget` |
| Interface Tunnel exposta | `target (server)`: `CheckIn` |
| Interfaces consumidas | `target`, `vRP` |
| Exports consumidos | `survival` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 9 |

### `taskbar`

**Função observada:** Minigame de barra de tempo (export `Task`), usado como teste de habilidade.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/taskbar`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/taskbar) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | `Task` |
| Callbacks NUI | `failure`, `success` |
| Interface Tunnel exposta | `taskbar (client)`: `Task` |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 5 |

### `tattooshop`

**Função observada:** Estúdio de tatuagem com NUI e câmera. Exporta `Apply`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/tattooshop`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/tattooshop) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, versão `1.5.0`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | `shared-side/*` |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `tattooshop:Apply` |
| Exports definidos | `Apply` |
| Callbacks NUI | `Change`, `Clean`, `Close`, `HandsUp`, `Rotate` |
| Interface Tunnel exposta | `tattooshop (server)`: `CheckWanted`, `Update`, `Verify` |
| Interfaces consumidas | `tattooshop`, `vRP` |
| Exports consumidos | `hud`, `skinshop` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 32 |

Voltar ao [índice de recursos](Recursos).
