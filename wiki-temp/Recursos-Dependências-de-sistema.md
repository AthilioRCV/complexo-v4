# Dependências de sistema ([system])

Recursos de infraestrutura em `resources/[system]`. A maioria é de terceiros: a autoria e a versão só aparecem aqui quando estão declaradas no próprio manifest ou em arquivo de licença.

Cada item abaixo vem do manifest e de uma varredura do código legível (Lua e JS de servidor/cliente, sem bundles web). "Eventos de rede registrados" lista `RegisterNetEvent`/`RegisterServerEvent`; handlers locais (`AddEventHandler`) estão em [Eventos e exports](Comandos-eventos-e-exports). Arquivos Luraph não foram analisados.

## Índice

- [`oxmysql`](#oxmysql) — Conector MySQL/MariaDB para FXServer (versão 2.
- [`pma-voice`](#pma-voice) — Voz por proximidade e rádio, configurada por convars no `server.
- [`PolyZone`](#polyzone) — Biblioteca de zonas (box, circle, combo, entity), versão 2.
- [`screenshot`](#screenshot) — Captura de tela do client (`requestScreenshotUpload`).
- [`sessionmanager`](#sessionmanager) — Gerenciador de sessão padrão do FiveM.
- [`smartphone`](#smartphone) — Celular com apps (WhatsApp, Instagram, Twitter, banco, Tinder etc.
- [`sounds`](#sounds) — Reprodução de sons via NUI.
- [`xsound`](#xsound) — Biblioteca de áudio (licença MIT, Xogy 2020) com 43 exports.

## Recursos

### `oxmysql`

**Função observada:** Conector MySQL/MariaDB para FXServer (versão 2.7.5, autor overextended). Usado pelo vRP via `query_async`.

> **Observação:** Terceiro.

| Item | Valor |
|---|---|
| Caminho | [`resources/[system]/oxmysql`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/oxmysql) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, game `common`, versão `2.7.5`, autor `overextended` |
| Scripts client | `ui.lua` |
| Scripts server | `dist/build.js` |
| Scripts shared | — |
| NUI | `web/build/index.html` |
| Depende de (manifest) | `/server:5104` |
| Comandos | — |
| Eventos de rede registrados | `oxmysql:loadResource`, `oxmysql:openUi` |
| Exports definidos | — |
| Callbacks NUI | `exit`, `fetchResource` |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | `Amazon RDS` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 9 |

### `pma-voice`

**Função observada:** Voz por proximidade e rádio, configurada por convars no `server.cfg`.

> **Observação:** Terceiro. O bundle da UI é minificado.

| Item | Valor |
|---|---|
| Caminho | [`resources/[system]/pma-voice`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/pma-voice) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `client/init/proximity.lua`, `client/init/init.lua`, `client/init/main.lua`, `client/init/submix.lua`, `client/module/*.lua`, `client/*.lua` |
| Scripts server | `server/**/*.lua` |
| Scripts shared | `shared.lua` |
| NUI | `ui/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `+radiotalk`, `-radiotalk`, `cycleproximity`, `setvoiceintent`, `volume` |
| Eventos de rede registrados | `onPlayerDropped`, `onPlayerJoining`, `pma-voice:Megaphone`, `pma-voice:Megaserver`, `pma-voice:addPlayerToCall`, `pma-voice:addPlayerToRadio`, `pma-voice:clSetPlayerCall`, `pma-voice:clSetPlayerRadio`, `pma-voice:removePlayerFromCall`, `pma-voice:removePlayerFromRadio`, `pma-voice:setPlayerCall`, `pma-voice:setPlayerRadio`, `pma-voice:setTalkingOnCall`, `pma-voice:setTalkingOnRadio`, `pma-voice:syncCallData`, `pma-voice:syncMegaphone`, `pma-voice:syncRadioData`, `pma-voice:toggleMute` |
| Exports definidos | `GetPlayersInRadioChannel`, `Mute`, `SetCallChannel`, `SetMumbleProperty`, `SetRadioChannel`, `SetTokoProperty`, `addChannelCheck`, `addPlayerToCall`, `addPlayerToRadio`, `clearProximityOverride`, `getCallVolume`, `getPlayersInRadioChannel`, `getRadioVolume`, `isValidPlayer`, `overrideProximityCheck`, `overrideProximityRange`, `overrideRadioNameGetter`, `registerCustomSubmix`, `removePlayerFromCall`, `removePlayerFromRadio`, `resetProximityCheck`, `setAllowProximityCycleState`, `setCallChannel`, `setCallVolume`, `setEffectSubmix`, `setListenerOverride`, `setPlayerCall`, `setPlayerRadio`, `setRadioChannel`, `setRadioVolume`, `setVoiceProperty`, `setVoiceState` |
| Callbacks NUI | `uiReady` |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Bundle web minificado | `ui/js/chunk-vendors.js` |
| Arquivos (sem node_modules/stream) | 22 |

### `PolyZone`

**Função observada:** Biblioteca de zonas (box, circle, combo, entity), versão 2.6.1.

> **Observação:** Terceiro. Usado pelo `target`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[system]/PolyZone`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/PolyZone) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, versão `2.6.1` |
| Scripts client | `client.lua`, `BoxZone.lua`, `EntityZone.lua`, `CircleZone.lua`, `ComboZone.lua`, `creation/client/*.lua` |
| Scripts server | `creation/server/*.lua`, `server.lua` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | — |
| Comandos | `pzadd`, `pzcancel`, `pzcreate`, `pzfinish`, `pzlast`, `pzundo` |
| Eventos de rede registrados | `PolyZone:TriggerZoneEvent`, `polyzone:printBox`, `polyzone:printCircle`, `polyzone:printPoly`, `polyzone:pzadd`, `polyzone:pzcancel`, `polyzone:pzcreate`, `polyzone:pzfinish`, `polyzone:pzlast`, `polyzone:pzundo` |
| Exports definidos | `TriggerZoneEvent` |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 14 |

### `screenshot`

**Função observada:** Captura de tela do client (`requestScreenshotUpload`).

> **Observação:** Terceiro. Código em `dist/` (compilado).

| Item | Valor |
|---|---|
| Caminho | [`resources/[system]/screenshot`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/screenshot) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5` |
| Scripts client | `dist/client.js` |
| Scripts server | `dist/server.js` |
| Scripts shared | — |
| NUI | `dist/ui.html` |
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
| Bundle web minificado | `dist/ui.js` |
| Arquivos (sem node_modules/stream) | 5 |

### `sessionmanager`

**Função observada:** Gerenciador de sessão padrão do FiveM.

> **Observação:** Terceiro.

| Item | Valor |
|---|---|
| Caminho | [`resources/[system]/sessionmanager`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/sessionmanager) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `client/empty.lua` |
| Scripts server | `server/host_lock.lua` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | — |
| Comandos | — |
| Eventos de rede registrados | `hostedSession`, `hostingSession` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `smartphone`

**Função observada:** Celular com apps (WhatsApp, Instagram, Twitter, banco, Tinder etc.) configurados em `config.json`.

> **Observação:** `server.js` é um bundle (~200 KB) que cria e altera tabelas próprias em tempo de execução. O `config.json` contém webhook preenchido.

| Item | Valor |
|---|---|
| Caminho | [`resources/[system]/smartphone`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/smartphone) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `adamant`, game `gta5` |
| Scripts client | `client.lua` |
| Scripts server | `server.js` |
| Scripts shared | — |
| NUI | `index.html` |
| Depende de (manifest) | — |
| Comandos | `smartphone-beta`, `smartphone-dump-lang`, `smartphone-setbase`, `smartphone-stable`, `tor_find`, `tor_id` |
| Eventos de rede registrados | `backend:req`, `backend:res` |
| Exports definidos | `addPaypalBalance`, `createApp`, `createTorMessage`, `delPaypalBalance`, `getPaypalBalance`, `getUserIdByPixKey`, `getWhatsappAvatar`, `isReady`, `setPaypalBalance`, `tchabibi` |
| Callbacks NUI | `backend`, `client` |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | `GHMattiMySQL`, `ghmattimysql`, `haze_mysql`, `mysql-async`, `oxmysql`, `pd-inventory`, `saltychat`, `vrp` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | `config.json` |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 49 |

### `sounds`

**Função observada:** Reprodução de sons via NUI.

| Item | Valor |
|---|---|
| Caminho | [`resources/[system]/sounds`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/sounds) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `sounds:Private` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 19 |

### `xsound`

**Função observada:** Biblioteca de áudio (licença MIT, Xogy 2020) com 43 exports.

> **Observação:** Terceiro.

| Item | Valor |
|---|---|
| Caminho | [`resources/[system]/xsound`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/xsound) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean` |
| Scripts client | `config.lua`, `client/main.lua`, `client/events.lua`, `client/commands.lua`, `client/exports/info.lua`, `client/exports/play.lua`, `client/exports/manipulation.lua`, `client/exports/events.lua`, `client/effects/main.lua`, `client/emulator/interact_sound/client.lua`, `addon/**/client/*.lua` |
| Scripts server | `config.lua`, `server/exports/play.lua`, `server/exports/manipulation.lua`, `server/emulator/interact_sound/server.lua`, `addon/**/server/*.lua` |
| Scripts shared | — |
| NUI | `html/index.html` |
| Depende de (manifest) | — |
| Comandos | `streamermode` |
| Eventos de rede registrados | `InteractSound_CL:PlayOnAll`, `InteractSound_CL:PlayOnOne`, `InteractSound_CL:PlayWithinDistance`, `InteractSound_SV:PlayOnAll`, `InteractSound_SV:PlayOnOne`, `InteractSound_SV:PlayOnSource`, `InteractSound_SV:PlayWithinDistance`, `client-muzik-cal`, `client-muzik-devamet`, `client-muzik-duraklat`, `client-muzik-durdur`, `muzik-cal`, `muzik-devamet`, `muzik-duraklat`, `muzik-durdur`, `xsound:stateSound` |
| Exports definidos | `Cal`, `Destroy`, `Devamet`, `Distance`, `Duraklat`, `Durdur`, `Pause`, `PlayUrl`, `PlayUrlPos`, `Position`, `Resume`, `TextToSpeech`, `TextToSpeechPos`, `destroyOnFinish`, `fadeIn`, `fadeOut`, `getAllAudioInfo`, `getDistance`, `getInfo`, `getLink`, `getMaxDuration`, `getPosition`, `getTimeStamp`, `getVolume`, `isDynamic`, `isLooped`, `isPaused`, `isPlayerCloseToAnySound`, `isPlayerInStreamerMode`, `isPlaying`, `onLoading`, `onPlayEnd`, `onPlayPause`, `onPlayResume`, `onPlayStart`, `repeatSound`, `setSoundDynamic`, `setSoundLoop`, `setSoundURL`, `setTimeStamp`, `setVolume`, `setVolumeMax`, `soundExists` |
| Callbacks NUI | `data_status`, `events` |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | `config.lua`, `html/scripts/config.js` |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 31 |

Voltar ao [índice de recursos](Recursos).
