# Índice de recursos

O repositório tem **98 recursos**: 75 em `[complexo]`, 8 em `[system]`, 14 em `[weapons]` e o `vrp`. Todos aparecem no [catálogo completo](Catálogo-de-recursos). As categorias abaixo são **editoriais**: foram definidas a partir do código (comandos, callbacks, Tunnel, seções), não só do nome da pasta.

| Página | Qtd. | Recursos |
|---|---|---|
| [Núcleo, jogador e interface](Recursos-Núcleo-jogador-e-interface) | 23 | `animacoes`, `barbershop`, `chat`, `device`, `dynamic`, `hoverfy`, `hud`, `initial`, `inventory`, `keyboard`, `loading`, `memory`, `notebook`, `notifycall`, `player`, `radial`, `request`, `showme`, `skinshop`, `spawn`, `target`, `taskbar`, `tattooshop` |
| [Economia, comércio e veículos](Recursos-Economia-e-veículos) | 13 | `bank`, `chest`, `crafting`, `dealership`, `engine`, `garages`, `impound`, `lscustoms`, `propertys`, `shops`, `vehcontrol`, `vehmenu`, `warehouse` |
| [Empregos, serviços e emergência](Recursos-Empregos-e-serviços) | 18 | `blipsystem`, `bus`, `cemitery`, `cleaner`, `deliver`, `evidence`, `farmer`, `inspect`, `markers`, `paramedic`, `police`, `radio`, `routes`, `service`, `taxi`, `tencode`, `towdriver`, `trucker` |
| [Mundo, atividades e mídia](Recursos-Mundo-e-atividades) | 18 | `arena`, `creative`, `doors`, `freecam`, `heliCam`, `luckywheel`, `metas`, `plants`, `postit`, `races`, `robberys`, `safecrack`, `slotmachine`, `stormfy`, `STORMFYAPI`, `t3_lockpick`, `tackle`, `zn_letreiro_cpx` |
| [Administração e gestão](Recursos-Administração) | 3 | `admin`, `megazord`, `painel` |
| [Dependências de sistema ([system])](Recursos-Dependências-de-sistema) | 8 | `oxmysql`, `pma-voice`, `PolyZone`, `screenshot`, `sessionmanager`, `smartphone`, `sounds`, `xsound` |
| [Assets de armas ([weapons])](Recursos-Armas) | 14 | `WEAPON_BRICK`, `WEAPON_COLTXM177`, `WEAPON_DILDO`, `WEAPON_FNFAL`, `WEAPON_FNSCAR`, `WEAPON_FROST`, `WEAPON_KARAMBIT`, `WEAPON_KATANA`, `WEAPON_NAILGUN`, `WEAPON_PARAFAL`, `WEAPON_QBZ83`, `WEAPON_SAUER`, `WEAPON_SHOES`, `WEAPON_THERMAL` |
| [Framework vRP](Framework-vRP) | 1 | `vrp` |

## O que cada página traz

Para cada recurso: função observada, caminho, manifest (versão, autor, scripts, NUI, `data_file`), dependências `@recurso/` do manifest, comandos, eventos de rede, exports, callbacks NUI, métodos da interface Tunnel, interfaces e exports consumidos, grupos verificados, queries preparadas, arquivos de configuração e código ofuscado.

## Próprios, terceiros e assets

| Tipo | Recursos |
|---|---|
| Autor de terceiro declarado no manifest ou em licença | `oxmysql` (overextended), `xsound` (Xogy, MIT), `t3_lockpick` (t3mpu5), `heliCam` (Seelvdot), `zn_letreiro_cpx` (Vagner ZN), `vrp` (ImagicTheCat) |
| Projetos públicos conhecidos, sem autor no manifest | `PolyZone` (manifest traz só descrição e versão 2.6.1), `pma-voice`, `screenshot`, `sessionmanager` (**inferência** pelo nome; autoria não declarada no repositório) |
| Sem autor declarado | os demais recursos de `[complexo]`, `smartphone` e `sounds` |
| Só assets | `[weapons]` (14), `metas`, `zn_letreiro_cpx` |

"Sem autor declarado" não significa que o recurso seja original da base. Significa só que o repositório não informa a origem.

## Código ofuscado ou compilado

| Recurso | Situação |
|---|---|
| `dealership` | Toda a lógica Lua (5 arquivos) em Luraph |
| `hud` | 7 arquivos Luraph; só `death.lua` e configs legíveis |
| `vrp` | `modules/player.lua` em Luraph |
| `inventory` | `client-side/notifyitens.lua` em Luraph |
| `stormfy` | `client.lua` em Luraph; `server.js` minificado |
| `smartphone` | `server.js` em bundle de ~200 KB |

Detalhes em [Limitações conhecidas](Limitações-conhecidas#código-ofuscado).
