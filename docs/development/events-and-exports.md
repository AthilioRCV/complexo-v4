# Comandos, eventos e exports

Índice gerado a partir do código legível. Cada nome foi extraído literalmente das chamadas `RegisterCommand`, `RegisterNetEvent`/`RegisterServerEvent`, `AddEventHandler` e `exports(...)`. O arquivo em que aparece está entre parênteses.

> Eventos de rede registrados no **servidor** podem ser disparados por qualquer client. Antes de reutilizar um deles, confira se o handler valida quem chamou. Ver [Segurança](../operations/security.md).

## Comandos

| Comando | Recurso | Arquivo |
|---|---|---|
| `addcar` | `admin` | `server-side/core.lua` |
| `addgem` | `admin` | `server-side/core.lua` |
| `admindebug` | `admin` | `server-side/core.lua` |
| `al` | `admin` | `server-side/core.lua` |
| `announce` | `admin` | `server-side/core.lua` |
| `ban` | `admin` | `server-side/core.lua` |
| `blips` | `admin` | `server-side/core.lua` |
| `cds` | `admin` | `server-side/core.lua` |
| `clearchest` | `admin` | `server-side/core.lua` |
| `clearinv` | `admin` | `server-side/core.lua` |
| `console` | `admin` | `server-side/core.lua` |
| `delete` | `admin` | `server-side/core.lua` |
| `fix` | `admin` | `server-side/core.lua` |
| `flash` | `admin` | `server-side/core.lua` |
| `fome` | `admin` | `server-side/core.lua` |
| `god` | `admin` | `server-side/core.lua` |
| `goda` | `admin` | `server-side/core.lua` |
| `group` | `admin` | `server-side/core.lua` |
| `hash` | `admin` | `server-side/core.lua` |
| `id` | `admin` | `server-side/core.lua` |
| `item` | `admin` | `server-side/core.lua` |
| `item2` | `admin` | `server-side/core.lua` |
| `itemall` | `admin` | `server-side/core.lua` |
| `kick` | `admin` | `server-side/core.lua` |
| `kickall` | `admin` | `server-side/core.lua` |
| `limbo` | `admin` | `server-side/core.lua` |
| `limpararea` | `admin` | `server-side/core.lua` |
| `nc` | `admin` | `server-side/core.lua` |
| `players` | `admin` | `server-side/core.lua` |
| `quake` | `admin` | `server-side/core.lua` |
| `remcar` | `admin` | `server-side/core.lua` |
| `remgem` | `admin` | `server-side/core.lua` |
| `save` | `admin` | `server-side/core.lua` |
| `source` | `admin` | `server-side/core.lua` |
| `spectate` | `admin` | `server-side/core.lua` |
| `tpcds` | `admin` | `server-side/core.lua` |
| `tpto` | `admin` | `server-side/core.lua` |
| `tptome` | `admin` | `server-side/core.lua` |
| `tpway` | `admin` | `server-side/core.lua` |
| `tuning` | `admin` | `server-side/core.lua` |
| `ugroups` | `admin` | `server-side/core.lua` |
| `unal` | `admin` | `server-side/core.lua` |
| `unban` | `admin` | `server-side/core.lua` |
| `ungroup` | `admin` | `server-side/core.lua` |
| `admbarbershop` | `barbershop` | `client-side/client.lua` |
| `chat` | `chat` | `cl_chat.lua` |
| `openChat` | `chat` | `cl_chat.lua` |
| `jump` | `creative` | `client-side/core.lua` |
| `emergencyFunctions` | `dynamic` | `client-side/core.lua` |
| `globalFunctions` | `dynamic` | `client-side/core.lua` |
| `car` | `garages` | `server-side/core.lua` |
| `dv` | `garages` | `server-side/core.lua` |
| `placa` | `impound` | `server-side/core.lua` |
| `+shortcuts` | `inventory` | `client-side/client.lua` |
| `-shortcuts` | `inventory` | `client-side/client.lua` |
| `moc` | `inventory` | `client-side/client.lua` |
| `enterNotifys` | `notifycall` | `client-side/core.lua` |
| `painel` | `painel` | `server-side/core.lua` |
| `112` | `player` | `server-side/core.lua` |
| `911` | `player` | `server-side/core.lua` |
| `ancorar` | `player` | `client-side/core.lua` |
| `cr` | `player` | `client-side/core.lua` |
| `e` | `player` | `server-side/core.lua` |
| `e2` | `player` | `server-side/core.lua` |
| `e3` | `player` | `server-side/core.lua` |
| `fps` | `player` | `client-side/core.lua` |
| `me` | `player` | `server-side/core.lua` |
| `+radiotalk` | `pma-voice` | `client/module/radio.lua` |
| `-radiotalk` | `pma-voice` | `client/module/radio.lua` |
| `cycleproximity` | `pma-voice` | `client/commands.lua` |
| `setvoiceintent` | `pma-voice` | `client/commands.lua` |
| `volume` | `pma-voice` | `client/commands.lua` |
| `cleanrec` | `police` | `server-side/core.lua` |
| `pzadd` | `PolyZone` | `creation/client/commands.lua` |
| `pzcancel` | `PolyZone` | `creation/client/commands.lua` |
| `pzcreate` | `PolyZone` | `creation/client/commands.lua` |
| `pzfinish` | `PolyZone` | `creation/client/commands.lua` |
| `pzlast` | `PolyZone` | `creation/client/commands.lua` |
| `pzundo` | `PolyZone` | `creation/client/commands.lua` |
| `+radial_menu` | `radial` | `client-side/client.lua` |
| `-radial_menu` | `radial` | `client-side/client.lua` |
| `U` | `request` | `client-side/core.lua` |
| `Y` | `request` | `client-side/core.lua` |
| `smartphone-beta` | `smartphone` | `server.js` |
| `smartphone-dump-lang` | `smartphone` | `server.js` |
| `smartphone-setbase` | `smartphone` | `server.js` |
| `smartphone-stable` | `smartphone` | `server.js` |
| `tor_find` | `smartphone` | `server.js` |
| `tor_id` | `smartphone` | `server.js` |
| `spawn` | `spawn` | `client-side/core.lua` |
| `+entityTarget` | `target` | `client-side/core.lua` |
| `-entityTarget` | `target` | `client-side/core.lua` |
| `enterTencodes` | `tencode` | `client-side/core.lua` |
| `vehControl` | `vehmenu` | `client-side/core.lua` |
| `+Information` | `vrp` | `client/base.lua` |
| `-Information` | `vrp` | `client/base.lua` |
| `Binds` | `vrp` | `client/gui.lua` |
| `Cancel` | `vrp` | `client/gui.lua` |
| `Crouch` | `vrp` | `client/gui.lua` |
| `Engine` | `vrp` | `client/gui.lua` |
| `HandsUp` | `vrp` | `client/gui.lua` |
| `Lock` | `vrp` | `client/gui.lua` |
| `Point` | `vrp` | `client/gui.lua` |
| `andar` | `vrp` | `client/gui.lua` |
| `streamermode` | `xsound` | `client/commands.lua` |

## Exports definidos

| Export | Recurso | Arquivo |
|---|---|---|
| `AddTaxs` | `bank` | `server-side/core.lua` |
| `AddTransactions` | `bank` | `server-side/core.lua` |
| `Invoices` | `bank` | `server-side/core.lua` |
| `Taxs` | `bank` | `server-side/core.lua` |
| `Transactions` | `bank` | `server-side/core.lua` |
| `Apply` | `barbershop` | `client-side/client.lua` |
| `Update` | `barbershop` | `client-side/client.lua` |
| `UpdateFace` | `barbershop` | `client-side/client.lua` |
| `UpdateHead` | `barbershop` | `client-side/client.lua` |
| `UpdateSkin` | `barbershop` | `client-side/client.lua` |
| `statusChat` | `chat` | `cl_chat.lua`, `sv_chat.lua` |
| `Device` | `device` | `client-side/core.lua` |
| `AddButton` | `dynamic` | `client-side/core.lua` |
| `SubMenu` | `dynamic` | `client-side/core.lua` |
| `openMenu` | `dynamic` | `client-side/core.lua` |
| `Signal` | `garages` | `server-side/core.lua` |
| `Revive` | `hud` | `client-side/death.lua` |
| `Buffs` | `inventory` | `server-side/core.lua` |
| `CleanWeapons` | `inventory` | `server-side/core.lua` |
| `DropsServer` | `inventory` | `server-side/core.lua` |
| `Weapons` | `inventory` | `client-side/client.lua` |
| `blockInvents` | `inventory` | `client-side/client.lua` |
| `returnWeapon` | `inventory` | `client-side/client.lua` |
| `useItem` | `inventory` | `client-side/client.lua` |
| `Memory` | `memory` | `client-side/core.lua` |
| `Arms` | `paramedic` | `client-side/core.lua` |
| `Legs` | `paramedic` | `client-side/core.lua` |
| `Plants` | `plants` | `server-side/core.lua` |
| `GetPlayersInRadioChannel` | `pma-voice` | `server/main.lua` |
| `Mute` | `pma-voice` | `client/init/main.lua` |
| `SetCallChannel` | `pma-voice` | `client/module/phone.lua` |
| `SetMumbleProperty` | `pma-voice` | `client/init/main.lua` |
| `SetRadioChannel` | `pma-voice` | `client/module/radio.lua` |
| `SetTokoProperty` | `pma-voice` | `client/init/main.lua` |
| `addChannelCheck` | `pma-voice` | `server/module/radio.lua` |
| `addPlayerToCall` | `pma-voice` | `client/module/phone.lua` |
| `addPlayerToRadio` | `pma-voice` | `client/module/radio.lua` |
| `clearProximityOverride` | `pma-voice` | `client/commands.lua` |
| `getCallVolume` | `pma-voice` | `client/init/main.lua` |
| `getPlayersInRadioChannel` | `pma-voice` | `server/main.lua` |
| `getRadioVolume` | `pma-voice` | `client/init/main.lua` |
| `isValidPlayer` | `pma-voice` | `server/main.lua` |
| `overrideProximityCheck` | `pma-voice` | `client/init/proximity.lua` |
| `overrideProximityRange` | `pma-voice` | `client/commands.lua` |
| `overrideRadioNameGetter` | `pma-voice` | `server/module/radio.lua` |
| `registerCustomSubmix` | `pma-voice` | `client/init/main.lua` |
| `removePlayerFromCall` | `pma-voice` | `client/module/phone.lua` |
| `removePlayerFromRadio` | `pma-voice` | `client/module/radio.lua` |
| `resetProximityCheck` | `pma-voice` | `client/init/proximity.lua` |
| `setAllowProximityCycleState` | `pma-voice` | `client/commands.lua` |
| `setCallChannel` | `pma-voice` | `client/module/phone.lua` |
| `setCallVolume` | `pma-voice` | `client/init/main.lua` |
| `setEffectSubmix` | `pma-voice` | `client/init/main.lua` |
| `setListenerOverride` | `pma-voice` | `client/init/proximity.lua` |
| `setPlayerCall` | `pma-voice` | `server/module/phone.lua` |
| `setPlayerRadio` | `pma-voice` | `server/module/radio.lua` |
| `setRadioChannel` | `pma-voice` | `client/module/radio.lua` |
| `setRadioVolume` | `pma-voice` | `client/init/main.lua` |
| `setVoiceProperty` | `pma-voice` | `client/init/main.lua` |
| `setVoiceState` | `pma-voice` | `client/init/proximity.lua` |
| `checkPrison` | `police` | `client-side/core.lua` |
| `TriggerZoneEvent` | `PolyZone` | `server.lua` |
| `Coords` | `propertys` | `server-side/propertys.lua` |
| `enterHomes` | `propertys` | `server-side/theft.lua` |
| `homesTheft` | `propertys` | `server-side/theft.lua` |
| `resetTheft` | `propertys` | `server-side/theft.lua` |
| `AddOption` | `radial` | `client-side/client.lua` |
| `safeCraking` | `safecrack` | `client-side/core.lua` |
| `Apply` | `skinshop` | `client-side/core.lua` |
| `addPaypalBalance` | `smartphone` | `server.js` |
| `createApp` | `smartphone` | `server.js` |
| `createTorMessage` | `smartphone` | `server.js` |
| `delPaypalBalance` | `smartphone` | `server.js` |
| `getPaypalBalance` | `smartphone` | `server.js` |
| `getUserIdByPixKey` | `smartphone` | `server.js` |
| `getWhatsappAvatar` | `smartphone` | `server.js` |
| `isReady` | `smartphone` | `server.js` |
| `setPaypalBalance` | `smartphone` | `server.js` |
| `tchabibi` | `smartphone` | `server.js` |
| `hasPermission` | `stormfy` | `adapter.lua` |
| `startLockpick` | `t3_lockpick` | `client-side/core.lua` |
| `AddBoxZone` | `target` | `client-side/core.lua` |
| `AddCircleZone` | `target` | `client-side/core.lua` |
| `AddTargetModel` | `target` | `client-side/core.lua` |
| `LabelText` | `target` | `client-side/core.lua` |
| `RemCircleZone` | `target` | `client-side/core.lua` |
| `Task` | `taskbar` | `client-side/core.lua` |
| `Apply` | `tattooshop` | `client-side/core.lua` |
| `Party` | `vrp` | `modules/party.lua` |
| `Cal` | `xsound` | `addon/crewphone/client/client.lua` |
| `Destroy` | `xsound` | `client/exports/manipulation.lua`, `server/exports/manipulation.lua` |
| `Devamet` | `xsound` | `addon/crewphone/client/client.lua` |
| `Distance` | `xsound` | `client/exports/manipulation.lua`, `server/exports/manipulation.lua` |
| `Duraklat` | `xsound` | `addon/crewphone/client/client.lua` |
| `Durdur` | `xsound` | `addon/crewphone/client/client.lua` |
| `Pause` | `xsound` | `client/exports/manipulation.lua`, `server/exports/manipulation.lua` |
| `PlayUrl` | `xsound` | `client/exports/play.lua`, `server/exports/play.lua` |
| `PlayUrlPos` | `xsound` | `client/exports/play.lua`, `server/exports/play.lua` |
| `Position` | `xsound` | `client/exports/manipulation.lua`, `server/exports/manipulation.lua` |
| `Resume` | `xsound` | `client/exports/manipulation.lua`, `server/exports/manipulation.lua` |
| `TextToSpeech` | `xsound` | `client/exports/play.lua`, `server/exports/play.lua` |
| `TextToSpeechPos` | `xsound` | `client/exports/play.lua`, `server/exports/play.lua` |
| `destroyOnFinish` | `xsound` | `client/exports/manipulation.lua`, `server/exports/manipulation.lua` |
| `fadeIn` | `xsound` | `client/effects/main.lua` |
| `fadeOut` | `xsound` | `client/effects/main.lua` |
| `getAllAudioInfo` | `xsound` | `client/exports/info.lua` |
| `getDistance` | `xsound` | `client/exports/info.lua` |
| `getInfo` | `xsound` | `client/exports/info.lua` |
| `getLink` | `xsound` | `client/exports/info.lua` |
| `getMaxDuration` | `xsound` | `client/exports/info.lua` |
| `getPosition` | `xsound` | `client/exports/info.lua` |
| `getTimeStamp` | `xsound` | `client/exports/info.lua` |
| `getVolume` | `xsound` | `client/exports/info.lua` |
| `isDynamic` | `xsound` | `client/exports/info.lua` |
| `isLooped` | `xsound` | `client/exports/info.lua` |
| `isPaused` | `xsound` | `client/exports/info.lua` |
| `isPlayerCloseToAnySound` | `xsound` | `client/exports/info.lua` |
| `isPlayerInStreamerMode` | `xsound` | `client/exports/info.lua` |
| `isPlaying` | `xsound` | `client/exports/info.lua` |
| `onLoading` | `xsound` | `client/exports/events.lua` |
| `onPlayEnd` | `xsound` | `client/exports/events.lua` |
| `onPlayPause` | `xsound` | `client/exports/events.lua` |
| `onPlayResume` | `xsound` | `client/exports/events.lua` |
| `onPlayStart` | `xsound` | `client/exports/events.lua` |
| `repeatSound` | `xsound` | `client/exports/manipulation.lua` |
| `setSoundDynamic` | `xsound` | `client/exports/manipulation.lua` |
| `setSoundLoop` | `xsound` | `client/exports/manipulation.lua` |
| `setSoundURL` | `xsound` | `client/exports/manipulation.lua` |
| `setTimeStamp` | `xsound` | `client/exports/manipulation.lua`, `server/exports/manipulation.lua` |
| `setVolume` | `xsound` | `client/exports/manipulation.lua`, `server/exports/manipulation.lua` |
| `setVolumeMax` | `xsound` | `client/exports/manipulation.lua` |
| `soundExists` | `xsound` | `client/exports/info.lua` |

## Eventos de rede registrados

| Evento | Recurso | Arquivo |
|---|---|---|
| `ToggleDebug` | `admin` | `client-side/core.lua` |
| `admin:Coords` | `admin` | `server-side/core.lua` |
| `admin:DebugToggle` | `admin` | `client-side/core.lua` |
| `admin:Flash` | `admin` | `client-side/core.lua` |
| `admin:KickAll` | `admin` | `client-side/core.lua` |
| `admin:initSpectate` | `admin` | `client-side/core.lua` |
| `admin:resetSpectate` | `admin` | `client-side/core.lua` |
| `admin:vehicleTuning` | `admin` | `client-side/core.lua` |
| `binoculos` | `animacoes` | `client-side/core.lua` |
| `camera` | `animacoes` | `client-side/core.lua` |
| `emotes` | `animacoes` | `client-side/core.lua` |
| `useBinoculos` | `animacoes` | `client-side/core.lua` |
| `useCamera` | `animacoes` | `client-side/core.lua` |
| `arena:Active` | `arena` | `server-side/core.lua` |
| `arena:Cancel` | `arena` | `server-side/core.lua` |
| `arena:Enter` | `arena` | `client-side/core.lua` |
| `arena:Exit` | `arena` | `client-side/core.lua`, `server-side/core.lua` |
| `arena:Feed` | `arena` | `server-side/core.lua` |
| `arena:Players` | `arena` | `client-side/core.lua`, `server-side/core.lua` |
| `arena:ResetStreek` | `arena` | `client-side/core.lua` |
| `arena:Respawn` | `arena` | `client-side/core.lua` |
| `Bank` | `bank` | `client-side/core.lua` |
| `barbershop:Apply` | `barbershop` | `client-side/client.lua` |
| `barbershop:Debug` | `barbershop` | `server-side/core.lua` |
| `syncarea` | `barbershop` | `client-side/client.lua` |
| `blipsystem:Clear` | `blipsystem` | `client-side/core.lua` |
| `blipsystem:Enter` | `blipsystem` | `client-side/core.lua`, `server-side/core.lua` |
| `blipsystem:Exit` | `blipsystem` | `client-side/core.lua` |
| `blipsystem:Full` | `blipsystem` | `client-side/core.lua` |
| `bus:Init` | `bus` | `client-side/core.lua` |
| `cemitery:finishBody` | `cemitery` | `client-side/core.lua` |
| `cemitery:initBody` | `cemitery` | `client-side/core.lua` |
| `__cfx_internal:commandFallback` | `chat` | `sv_chat.lua` |
| `__cfx_internal:serverPrint` | `chat` | `cl_chat.lua` |
| `chat:addMessage` | `chat` | `cl_chat.lua` |
| `chat:addSuggestion` | `chat` | `cl_chat.lua` |
| `chat:clear` | `chat` | `cl_chat.lua` |
| `chat:clearSuggestions` | `chat` | `cl_chat.lua` |
| `chat:messageEntered` | `chat` | `sv_chat.lua` |
| `chatLB` | `chat` | `cl_chat.lua` |
| `chatME` | `chat` | `cl_chat.lua` |
| `chatMessage` | `chat` | `cl_chat.lua` |
| `chest:Close` | `chest` | `client-side/core.lua` |
| `chest:Update` | `chest` | `client-side/core.lua` |
| `chest:Upgrade` | `chest` | `server-side/core.lua` |
| `crafting:Update` | `crafting` | `client-side/core.lua` |
| `crafting:openSource` | `crafting` | `client-side/core.lua` |
| `crafting:populateSlot` | `crafting` | `server-side/core.lua` |
| `crafting:updateSlot` | `crafting` | `server-side/core.lua` |
| `dealership:openSystem` | `dealership` | `client-side/main.lua` |
| `deliver:Starting` | `deliver` | `client-side/core.lua` |
| `doors:Update` | `doors` | `client-side/core.lua` |
| `dynamic:EmergencyAnnounce` | `dynamic` | `server-side/core.lua` |
| `dynamic:animalFunctions` | `dynamic` | `client-side/core.lua` |
| `dynamic:animalSpawn` | `dynamic` | `client-side/core.lua` |
| `dynamic:closeSystem` | `dynamic` | `client-side/core.lua` |
| `engine:syncFuel` | `engine` | `client-side/client.lua` |
| `engine:tryFuel` | `engine` | `server-side/core.lua` |
| `engine:vehTuning` | `engine` | `client-side/client.lua` |
| `evidence:dropEvidence` | `evidence` | `server-side/core.lua` |
| `evidence:pickupEvidence` | `evidence` | `server-side/core.lua` |
| `evidence:removeEvidence` | `evidence` | `server-side/core.lua` |
| `farmer:Fruitman` | `farmer` | `server-side/core.lua` |
| `farmer:Lumberman` | `farmer` | `server-side/core.lua` |
| `farmer:Minerman` | `farmer` | `server-side/core.lua` |
| `farmer:Remover` | `farmer` | `client-side/core.lua` |
| `farmer:Table` | `farmer` | `client-side/core.lua` |
| `farmer:Transporter` | `farmer` | `server-side/core.lua` |
| `freecam:Active` | `freecam` | `client-side/core.lua` |
| `garages:Close` | `garages` | `client-side/core.lua` |
| `garages:Delete` | `garages` | `client-side/core.lua` |
| `garages:Impound` | `garages` | `client-side/core.lua`, `server-side/core.lua` |
| `garages:Key` | `garages` | `server-side/core.lua` |
| `garages:Lock` | `garages` | `server-side/core.lua` |
| `garages:Propertys` | `garages` | `client-side/core.lua`, `server-side/core.lua` |
| `garages:deleteVehicle` | `garages` | `server-side/core.lua` |
| `playVehicleAlarm` | `garages` | `client-side/core.lua` |
| `hoverfy:Insert` | `hoverfy` | `client-side/core.lua` |
| `survival:DeathLogin` | `hud` | `client-side/death.lua` |
| `impound:Check` | `impound` | `server-side/core.lua` |
| `police:Arrest` | `impound` | `server-side/core.lua` |
| `police:Impound` | `impound` | `server-side/core.lua` |
| `police:Plate` | `impound` | `server-side/core.lua` |
| `initial:Client` | `initial` | `client-side/core.lua` |
| `inspect:Open` | `inspect` | `client-side/core.lua` |
| `police:runInspect` | `inspect` | `server-side/core.lua` |
| `Cocaine` | `inventory` | `client-side/drugs.lua` |
| `Crack` | `inventory` | `client-side/drugs.lua` |
| `Drunk` | `inventory` | `client-side/drugs.lua` |
| `Energetic` | `inventory` | `client-side/drugs.lua` |
| `Heroin` | `inventory` | `client-side/drugs.lua` |
| `Joint` | `inventory` | `client-side/drugs.lua` |
| `Lean` | `inventory` | `client-side/drugs.lua` |
| `Metadone` | `inventory` | `client-side/drugs.lua` |
| `Methamphetamine` | `inventory` | `client-side/drugs.lua` |
| `Oxycontin` | `inventory` | `client-side/drugs.lua` |
| `drops:Adicionar` | `inventory` | `client-side/client.lua` |
| `drops:Remover` | `inventory` | `client-side/client.lua` |
| `inspect:Open` | `inventory` | `client-side/client.lua` |
| `inventory:Cancel` | `inventory` | `client-side/client.lua` |
| `inventory:Carry` | `inventory` | `server-side/rope.lua` |
| `inventory:CarryDetach` | `inventory` | `server-side/rope.lua` |
| `inventory:CleanWeapons` | `inventory` | `client-side/client.lua` |
| `inventory:Close` | `inventory` | `client-side/client.lua` |
| `inventory:Drink` | `inventory` | `server-side/core.lua` |
| `inventory:DrugsBlips` | `inventory` | `client-side/drugs.lua` |
| `inventory:Electricity` | `inventory` | `server-side/electricity.lua` |
| `inventory:Firecracker` | `inventory` | `client-side/client.lua` |
| `inventory:Robberys` | `inventory` | `server-side/robberys.lua` |
| `inventory:SendLetter` | `inventory` | `server-side/core.lua` |
| `inventory:ServerCarry` | `inventory` | `server-side/rope.lua` |
| `inventory:Slot` | `inventory` | `client-side/client.lua` |
| `inventory:StealTrunk` | `inventory` | `client-side/client.lua` |
| `inventory:Stockade` | `inventory` | `server-side/stockade.lua` |
| `inventory:Update` | `inventory` | `client-side/client.lua` |
| `inventory:applyCondom` | `inventory` | `client-side/client.lua` |
| `inventory:applyPlate` | `inventory` | `server-side/core.lua` |
| `inventory:blockButtons` | `inventory` | `client-side/client.lua` |
| `inventory:clearWeapons` | `inventory` | `client-side/client.lua` |
| `inventory:explodeTyres` | `inventory` | `client-side/client.lua` |
| `inventory:parachuteColors` | `inventory` | `client-side/client.lua` |
| `inventory:preventWeapon` | `inventory` | `client-side/client.lua` |
| `inventory:repairAdmin` | `inventory` | `client-side/client.lua` |
| `inventory:updateInterfaceAchievements` | `inventory` | `client-side/client.lua` |
| `inventory:verifyWeapon` | `inventory` | `client-side/client.lua` |
| `player:RollVehicle` | `inventory` | `server-side/core.lua` |
| `police:runInspect` | `inventory` | `server-side/core.lua` |
| `putcondom` | `inventory` | `client-side/client.lua` |
| `trunkchest:Open` | `inventory` | `client-side/client.lua` |
| `trunkchest:forceTrunk` | `inventory` | `server-side/vehicle.lua` |
| `trunkchest:openTrunk` | `inventory` | `server-side/vehicle.lua` |
| `onClientResourceStart` | `loading` | `client-side/core.lua` |
| `lscustoms:attemptPurchase` | `lscustoms` | `server-side/core.lua` |
| `lscustoms:inVehicle` | `lscustoms` | `server-side/core.lua` |
| `lscustoms:purchaseFailed` | `lscustoms` | `client-side/core.lua` |
| `lscustoms:purchaseSuccessful` | `lscustoms` | `client-side/core.lua` |
| `lscustoms:updateVehicle` | `lscustoms` | `server-side/core.lua` |
| `luckywheel:Target` | `luckywheel` | `client-side/core.lua` |
| `markers:Add` | `markers` | `client-side/core.lua`, `server-side/core.lua` |
| `markers:Clear` | `markers` | `client-side/core.lua` |
| `markers:Full` | `markers` | `client-side/core.lua` |
| `markers:Remove` | `markers` | `client-side/core.lua` |
| `HCheat:TempDisableDetection` | `megazord` | `client-side/core.lua` |
| `megazord:Screenshot` | `megazord` | `client-side/core.lua` |
| `yourweapons` | `megazord` | `client-side/core.lua` |
| `notebook:openSystem` | `notebook` | `client-side/core.lua` |
| `NotifyPush` | `notifycall` | `client-side/core.lua` |
| `paramedic:Bandage` | `paramedic` | `server-side/core.lua` |
| `paramedic:Bed` | `paramedic` | `server-side/core.lua` |
| `paramedic:Diagnostic` | `paramedic` | `server-side/core.lua` |
| `paramedic:Injuries` | `paramedic` | `client-side/core.lua` |
| `paramedic:Reposed` | `paramedic` | `server-side/core.lua` |
| `paramedic:Reset` | `paramedic` | `client-side/core.lua` |
| `paramedic:Revive` | `paramedic` | `server-side/core.lua` |
| `paramedic:Treatment` | `paramedic` | `server-side/core.lua` |
| `paramedic:bloodDeath` | `paramedic` | `server-side/core.lua` |
| `paramedic:extractBlood` | `paramedic` | `server-side/core.lua` |
| `paramedic:presetBurn` | `paramedic` | `server-side/core.lua` |
| `paramedic:presetPlaster` | `paramedic` | `server-side/core.lua` |
| `plants:Cloning` | `plants` | `server-side/core.lua` |
| `plants:Collect` | `plants` | `server-side/core.lua` |
| `plants:Informations` | `plants` | `client-side/core.lua` |
| `plants:New` | `plants` | `client-side/core.lua` |
| `plants:Remover` | `plants` | `client-side/core.lua` |
| `plants:Table` | `plants` | `client-side/core.lua` |
| `cleanEffectDrugs` | `player` | `client-side/core.lua` |
| `player:Charge` | `player` | `server-side/core.lua` |
| `player:Commands` | `player` | `client-side/core.lua` |
| `player:Death` | `player` | `server-side/core.lua` |
| `player:Doors` | `player` | `server-side/core.lua` |
| `player:DuiTable` | `player` | `client-side/core.lua` |
| `player:DuiUpdate` | `player` | `client-side/core.lua` |
| `player:Megaphone` | `player` | `client-side/core.lua` |
| `player:MushroomTea` | `player` | `client-side/core.lua` |
| `player:Outfit` | `player` | `server-side/core.lua` |
| `player:Preset` | `player` | `server-side/core.lua` |
| `player:Relationship` | `player` | `client-side/core.lua` |
| `player:Residuals` | `player` | `client-side/core.lua` |
| `player:Stress` | `player` | `server-side/core.lua` |
| `player:Texture` | `player` | `server-side/core.lua` |
| `player:Yoga` | `player` | `client-side/core.lua` |
| `player:carryPlayer` | `player` | `server-side/core.lua` |
| `player:checkShoes` | `player` | `server-side/core.lua` |
| `player:checkTrash` | `player` | `client-side/core.lua`, `server-side/core.lua` |
| `player:checkTrunk` | `player` | `client-side/core.lua`, `server-side/core.lua` |
| `player:cvFunctions` | `player` | `server-side/core.lua` |
| `player:enterTrash` | `player` | `client-side/core.lua` |
| `player:enterTrunk` | `player` | `client-side/core.lua` |
| `player:inBennys` | `player` | `client-side/core.lua` |
| `player:playerCarry` | `player` | `client-side/core.lua` |
| `player:ropeCarry` | `player` | `client-side/core.lua` |
| `player:seatPlayer` | `player` | `client-side/core.lua` |
| `player:syncDoors` | `player` | `client-side/core.lua` |
| `player:syncDoorsOptions` | `player` | `client-side/core.lua` |
| `player:syncHoodOptions` | `player` | `client-side/core.lua` |
| `player:syncWins` | `player` | `client-side/core.lua` |
| `player:winsFunctions` | `player` | `server-side/core.lua` |
| `resetEnergetic` | `player` | `client-side/core.lua` |
| `setCocaine` | `player` | `client-side/core.lua` |
| `setDrunkTime` | `player` | `client-side/core.lua` |
| `setEnergetic` | `player` | `client-side/core.lua` |
| `setMeth` | `player` | `client-side/core.lua` |
| `police:Mdt` | `police` | `client-side/core.lua` |
| `police:Update` | `police` | `client-side/core.lua` |
| `police:prisonClothes` | `police` | `server-side/core.lua` |
| `postit:deletePostIts` | `postit` | `client-side/core.lua` |
| `postit:initPostit` | `postit` | `client-side/core.lua` |
| `propertys:Blips` | `propertys` | `client-side/core.lua` |
| `propertys:Buy` | `propertys` | `server-side/core.lua` |
| `propertys:Clothes` | `propertys` | `server-side/core.lua` |
| `propertys:ClothesReset` | `propertys` | `client-side/core.lua` |
| `propertys:Credentials` | `propertys` | `server-side/core.lua` |
| `propertys:Enter` | `propertys` | `client-side/core.lua` |
| `propertys:Lock` | `propertys` | `server-side/core.lua` |
| `propertys:Markers` | `propertys` | `client-side/core.lua` |
| `propertys:Sell` | `propertys` | `server-side/core.lua` |
| `propertys:Table` | `propertys` | `client-side/core.lua` |
| `propertys:Toggle` | `propertys` | `server-side/core.lua` |
| `propertys:Update` | `propertys` | `client-side/core.lua` |
| `propertys:UpdateCalled` | `propertys` | `client-side/theft.lua` |
| `propertys:Weight` | `propertys` | `client-side/core.lua` |
| `propertys:invadePolice` | `propertys` | `client-side/theft.lua` |
| `propertys:invadeSystem` | `propertys` | `server-side/theft.lua` |
| `dynamic:EmergencyAnnounce` | `radial` | `server-side/core.lua` |
| `radio:RadioClean` | `radio` | `client-side/core.lua` |
| `radio:RadioNui` | `radio` | `client-side/core.lua` |
| `robberys:Init` | `robberys` | `client-side/core.lua`, `server-side/core.lua` |
| `service:Add` | `service` | `server-side/core.lua` |
| `service:Hierarchy` | `service` | `server-side/core.lua` |
| `service:Label` | `service` | `client-side/core.lua` |
| `service:Open` | `service` | `client-side/core.lua` |
| `service:Remove` | `service` | `server-side/core.lua` |
| `service:Toggle` | `service` | `client-side/core.lua`, `server-side/core.lua` |
| `service:Update` | `service` | `client-side/core.lua` |
| `shops:populateSlot` | `shops` | `server-side/core.lua` |
| `shops:updateSlot` | `shops` | `server-side/core.lua` |
| `showme:pressMe` | `showme` | `client-side/core.lua` |
| `showme:removeMe` | `showme` | `client-side/core.lua` |
| `skinshop:Apply` | `skinshop` | `client-side/core.lua` |
| `skinshop:Open` | `skinshop` | `client-side/core.lua` |
| `skinshop:Remove` | `skinshop` | `server-side/core.lua` |
| `skinshop:setArms` | `skinshop` | `client-side/core.lua` |
| `skinshop:setGlasses` | `skinshop` | `client-side/core.lua` |
| `skinshop:setHat` | `skinshop` | `client-side/core.lua` |
| `skinshop:setMask` | `skinshop` | `client-side/core.lua` |
| `skinshop:setPants` | `skinshop` | `client-side/core.lua` |
| `skinshop:setShirt` | `skinshop` | `client-side/core.lua` |
| `skinshop:setShoes` | `skinshop` | `client-side/core.lua` |
| `skinshop:setTorso` | `skinshop` | `client-side/core.lua` |
| `skinshop:setVest` | `skinshop` | `client-side/core.lua` |
| `updateRoupas` | `skinshop` | `client-side/core.lua` |
| `slotmachine:Init` | `slotmachine` | `client-side/core.lua` |
| `spawn:Increment` | `spawn` | `client-side/core.lua` |
| `spawn:Opened` | `spawn` | `client-side/core.lua` |
| `spawn:justSpawn` | `spawn` | `client-side/core.lua` |
| `lafy:req` | `stormfy` | `server.js` |
| `tackle:Player` | `tackle` | `client-side/client.lua` |
| `tackle:Update` | `tackle` | `server-side/core.lua` |
| `hup:phoneObject` | `target` | `server-side/core.lua` |
| `target:BedDeitar` | `target` | `client-side/medic.lua` |
| `target:BedDestroy` | `target` | `client-side/medic.lua` |
| `target:BedPickup` | `target` | `client-side/medic.lua` |
| `target:CallWorks` | `target` | `server-side/core.lua` |
| `target:Debug` | `target` | `client-side/core.lua` |
| `target:Dismantles` | `target` | `client-side/core.lua` |
| `target:PutBed` | `target` | `client-side/beds.lua` |
| `target:RollVehicle` | `target` | `client-side/core.lua` |
| `target:SitChair` | `target` | `client-side/chairs.lua` |
| `target:StartTreatment` | `target` | `client-side/beds.lua` |
| `target:Treatment` | `target` | `client-side/beds.lua` |
| `target:UpBed` | `target` | `client-side/beds.lua`, `client-side/medic.lua` |
| `target:UpChair` | `target` | `client-side/chairs.lua` |
| `target:animDeitar` | `target` | `client-side/core.lua` |
| `tattooshop:Apply` | `tattooshop` | `client-side/core.lua` |
| `towdriver:ClientTow` | `towdriver` | `client-side/core.lua` |
| `towdriver:ServerTow` | `towdriver` | `server-side/core.lua` |
| `towdriver:Toggle` | `towdriver` | `client-side/core.lua` |
| `towdriver:Tow` | `towdriver` | `client-side/core.lua` |
| `towdriver:invokeTow` | `towdriver` | `client-side/core.lua` |
| `trucker:initDiesel` | `trucker` | `client-side/core.lua` |
| `trucker:initFuel` | `trucker` | `client-side/core.lua` |
| `trucker:initVehicles` | `trucker` | `client-side/core.lua` |
| `trucker:initWood` | `trucker` | `client-side/core.lua` |
| `CleanVehicle` | `vrp` | `modules/vehicles.lua` |
| `Queue:Connect` | `vrp` | `modules/queue.lua` |
| `SaveServer` | `vrp` | `modules/inventory.lua` |
| `objects:Adicionar` | `vrp` | `client/objects.lua` |
| `objects:Remover` | `vrp` | `client/objects.lua` |
| `objects:Table` | `vrp` | `client/objects.lua` |
| `vRP:Active` | `vrp` | `client/player.lua` |
| `vRP:AddExplosion` | `vrp` | `client/objects.lua` |
| `vRP:Explosion` | `vrp` | `client/objects.lua` |
| `warehouse:Password` | `warehouse` | `server-side/core.lua` |
| `warehouse:Update` | `warehouse` | `client-side/core.lua` |
| `warehouse:Upgrade` | `warehouse` | `server-side/core.lua` |
| `warehouse:Weight` | `warehouse` | `client-side/core.lua` |

Eventos de rede dos recursos de `[system]` seguem a documentação de cada projeto e não são repetidos aqui.

## Eventos locais (AddEventHandler) dos recursos próprios

| Evento | Recurso |
|---|---|
| `gameEventTriggered` | `arena` |
| `Disconnect` | `bank` |
| `Disconnect` | `barbershop` |
| `Disconnect` | `blipsystem` |
| `Disconnect` | `chest` |
| `chest:Open` | `chest` |
| `crafting:openSystem` | `crafting` |
| `onClientResourceStop` | `creative` |
| `gameEventTriggered` | `engine` |
| `Connect` | `farmer` |
| `Disconnect` | `farmer` |
| `onResourceStop` | `freecam` |
| `Connect` | `garages` |
| `garages:LockVehicle` | `garages` |
| `plateEveryone` | `garages` |
| `platePlayers` | `garages` |
| `plateReveryone` | `garages` |
| `signalRemove` | `garages` |
| `Disconnect` | `impound` |
| `Connect` | `inventory` |
| `Disconnect` | `inventory` |
| `Register:Init` | `inventory` |
| `SaveServer` | `inventory` |
| `Weapon` | `inventory` |
| `inventory:BuffServer` | `inventory` |
| `inventory:applyTemporary` | `inventory` |
| `inventory:saveTemporary` | `inventory` |
| `utils:GetVehiclePedIsIn` | `inventory` |
| `utils:PedWeapons` | `inventory` |
| `Disconnect` | `lscustoms` |
| `Disconnect` | `luckywheel` |
| `Disconnect` | `markers` |
| `explosionEvent` | `megazord` |
| `gameEventTriggered` | `megazord` |
| `onClientResourceStart` | `megazord` |
| `onClientResourceStop` | `megazord` |
| `onResourceStart` | `megazord` |
| `Disconnect` | `paramedic` |
| `gameEventTriggered` | `paramedic` |
| `Connect` | `plants` |
| `SaveServer` | `plants` |
| `Connect` | `player` |
| `Disconnect` | `player` |
| `Discord` | `player` |
| `gameEventTriggered` | `player` |
| `Connect` | `police` |
| `CharacterChosen` | `propertys` |
| `Connect` | `propertys` |
| `Disconnect` | `propertys` |
| `Disconnect` | `races` |
| `Connect` | `robberys` |
| `Connect` | `routes` |
| `shops:Burger` | `shops` |
| `shops:Chihuahua` | `shops` |
| `shops:Coffee` | `shops` |
| `shops:Donut` | `shops` |
| `shops:Fuel` | `shops` |
| `shops:Hotdog` | `shops` |
| `shops:Medic` | `shops` |
| `shops:Open` | `shops` |
| `shops:Soda` | `shops` |
| `shops:Water` | `shops` |
| `Connect` | `slotmachine` |
| `Disconnect` | `slotmachine` |
| `onResourceStart` | `spawn` |
| `entityRemoved` | `stormfy` |
| `onResourceStart` | `stormfy` |
| `onResourceStop` | `stormfy` |
| `playerDropped` | `stormfy` |
| `Disconnect` | `towdriver` |
| `towdriver:Call` | `towdriver` |
| `Connect` | `vrp` |
| `Disconnect` | `vrp` |
| `Discord` | `vrp` |
| `Queue:Connecting` | `vrp` |
| `Queue:Remove` | `vrp` |
| `Salary:Add` | `vrp` |
| `Salary:Remove` | `vrp` |
| `onResourceStart` | `vrp` |
| `playerConnecting` | `vrp` |
| `playerDropped` | `vrp` |
| `smartphone:onPayFine` | `vrp` |
| `smartphone:service_request` | `vrp` |
| `vRP:ActivePass` | `vrp` |
| `vRP:Rewards` | `vrp` |
| `warehouse:openSystem` | `warehouse` |

## Eventos disparados sem handler no código legível

Estes eventos são disparados (`TriggerEvent`/`TriggerServerEvent`) mas nenhum handler foi encontrado no código legível. O handler pode estar em arquivo ofuscado (ex.: `hud`), em `[addons]` (ausente) ou não existir. **Requer validação do mantenedor.**

| Evento | Disparado por |
|---|---|
| `AnyResourceStop` | `creative` |
| `DebugObjects` | `barbershop` |
| `DeleteObject` | `inventory`, `target`, `vrp` |
| `DeletePed` | `creative`, `inventory`, `taxi` |
| `Health` | `inventory` |
| `Hunger` | `inventory` |
| `Notify` | `admin`, `animacoes`, `bus`, `cemitery`, `cleaner`, `deliver`, `engine`, `garages`, `inventory`, `notebook`, `paramedic`, `player`, `pma-voice`, `propertys`, `routes`, `slotmachine`, `smartphone`, `stormfy`, `target`, `towdriver`, `trucker` |
| `Progress` | `animacoes`, `cleaner`, `police`, `propertys`, `routes` |
| `Queue:playerJoinQueue` | `vrp` |
| `Remove:Wante` | `inventory` |
| `Reposed` | `paramedic`, `target` |
| `Thirst` | `inventory` |
| `Wanted` | `inventory`, `propertys` |
| `barbershop:Open` | `spawn` |
| `blipsystem:serviceExit` | `police` |
| `discordLogs` | `police`, `vrp` |
| `engine:insertBrakes` | `garages` |
| `engine:remPumpEntity` | `engine` |
| `esx:getSharedObject` | `xsound` |
| `garages:dismantleVehicle` | `inventory` |
| `heliCam:spotlight` | `heliCam` |
| `hud:Passport` | `vrp` |
| `hud:Radio` | `radio` |
| `hud:RemoveHood` | `hud` |
| `hud:ScubaRemove` | `hud` |
| `hud:Voice` | `pma-voice` |
| `hud:Voip` | `pma-voice` |
| `hud:Weapon` | `inventory` |
| `hud:active` | `barbershop`, `heliCam`, `hud`, `spawn` |
| `initial:Open` | `spawn` |
| `inventory:MakeProducts` | `cemitery` |
| `inventory:RemoveWeapon` | `inventory` |
| `inventory:preventWeapon2` | `hud` |
| `lafy:deny` | `stormfy` |
| `lafy:hand` | `stormfy` |
| `lafy:invoke` | `stormfy` |
| `lafy:maxDistance` | `stormfy` |
| `lafy:open` | `stormfy` |
| `lafy:toggle` | `stormfy` |
| `lafy:volume` | `stormfy` |
| `oxmysql:error` | `oxmysql` |
| `oxmysql:fetchResource` | `oxmysql` |
| `oxmysql:transaction-error` | `oxmysql` |
| `player:jobClothes` | `cleaner` |
| `pma-voice:radioActive` | `pma-voice` |
| `pma-voice:registerCustomSubmixes` | `pma-voice` |
| `pma-voice:setTalkingMode` | `pma-voice` |
| `smartphone:createSMS` | `smartphone` |
| `smartphone:pusher` | `smartphone` |
| `sounds:source` | `propertys` |
| `vRP:BucketClient` | `spawn` |
| `vRP:BucketServer` | `propertys`, `spawn` |
| `xSound:songStopPlaying` | `xsound` |
