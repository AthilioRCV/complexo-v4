# NUI

NUI são páginas HTML carregadas pelo client do FiveM e desenhadas sobre o jogo. Neste repositório, **52 recursos** declaram `ui_page` (ou `loadscreen`).

## Fluxo

```mermaid
sequenceDiagram
    participant L as Lua (client)
    participant N as NUI (JS)
    participant S as Servidor
    L->>N: SendNUIMessage({ ... })
    N->>N: window.addEventListener("message")
    N->>L: POST http://<recurso>/<callback> (JSON)
    L->>L: RegisterNUICallback("<callback>", fn(Data, Callback))
    L->>S: vSERVER.Funcao(...)  (Tunnel)
    S-->>L: retorno
    L-->>N: Callback(resultado)
```

Exemplo real, recurso `tencode`:

```lua
-- client-side/core.lua
RegisterCommand("enterTencodes",function()
	if LocalPlayer["state"]["Police"] and LocalPlayer["state"]["Route"] < 900000 and not IsPauseMenuActive() then
		SetNuiFocus(true,true)
		SetCursorLocation(0.5,0.1)
		SendNUIMessage({ tencode = true })
	end
end)

RegisterNUICallback("sendCode",function(Data,Callback)
	SetNuiFocus(false,false)
	SetCursorLocation(0.5,0.5)
	vSERVER.sendCode(Data["code"])
	SendNUIMessage({ tencode = false })

	Callback("Ok")
end)
```

```js
// web-side/jquery.js
window.addEventListener("message",function(event){ /* ... */ });
$.post("http://tencode/sendCode",JSON.stringify({ code: data }));
```

## Convenções observadas

| Ponto | Formas encontradas |
|---|---|
| Campo que identifica a mensagem | `action`, `name` (com `payload`), `type`, ou chaves livres (`{ tencode = true }`) |
| URL do callback | `http://<recurso>/<callback>` (jQuery `$.post`) ou `https://<recurso>/<callback>` com `fetch`; varia por recurso |
| Resposta do callback | `Callback("Ok")` na maioria; alguns devolvem dados |
| Foco | `SetNuiFocus(true,true)` ao abrir e `SetNuiFocus(false,false)` ao fechar |
| Pasta | `web-side/` na maioria; também `web/`, `html/`, `dist/` |

## Recursos com NUI

A coluna *Mensagens* lista valores literais de `action`/`name`/`type` enviados por `SendNUIMessage` no código legível. Mensagens com chaves livres não aparecem. *Callbacks* é a quantidade de `RegisterNUICallback`; os nomes estão em cada página de [recursos](../resources/index.md).

| Recurso | Pasta | Página | Callbacks | Mensagens (amostra) |
|---|---|---|---|---|
| `arena` | `[complexo]` | `web-side/index.html` | 0 | `Hide`, `Players`, `Show` |
| `bank` | `[complexo]` | `web-side/index.html` | 19 | `Hide`, `Open` |
| `barbershop` | `[complexo]` | `web-side/index.html` | 5 | — |
| `chat` | `[complexo]` | `html/index.html` | 2 | `ON_CLEAR`, `ON_OPEN`, `ON_SUGGESTIONS_REMOVE` |
| `chest` | `[complexo]` | `web-side/index.html` | 5 | `Close`, `Open` |
| `crafting` | `[complexo]` | `web-side/index.html` | 6 | `hideNUI`, `showNUI` |
| `dealership` | `[complexo]` | `web/index.html` | 0 | — |
| `device` | `[complexo]` | `web-side/index.html` | 2 | `Open` |
| `doors` | `[complexo]` | `web-side/index.html` | 0 | `Hide`, `Show` |
| `dynamic` | `[complexo]` | `web-side/index.html` | 2 | — |
| `engine` | `[complexo]` | `web-side/index.html` | 0 | `hideFuel`, `setFuel`, `showFuel` |
| `garages` | `[complexo]` | `web-side/index.html` | 8 | `Visible`, `closeNUI`, `openNUI`, `setData` |
| `heliCam` | `[complexo]` | `web-side/index.html` | 0 | `hide`, `show`, `update` |
| `hoverfy` | `[complexo]` | `web-side/index.html` | 0 | `Hide`, `Show` |
| `hud` | `[complexo]` | `web-side/index.html` | 0 | `Open`, `Update` |
| `initial` | `[complexo]` | `web-side/index.html` | 1 | `Open` |
| `inspect` | `[complexo]` | `web-side/index.html` | 5 | `hideMenu`, `showMenu` |
| `inventory` | `[complexo]` | `web-side/index.html` | 9 | `hideMenu`, `setOtherInventory`, `setPlayerData`, `setPlayerInventory`, `showHotbar`, `showMenu`, `updateEnsing` |
| `keyboard` | `[complexo]` | `web-side/index.html` | 2 | `Open` |
| `loading` | `[complexo]` | `loadscreen: web-side/index.html` | 0 | — |
| `lscustoms` | `[complexo]` | `web-side/index.html` | 2 | — |
| `memory` | `[complexo]` | `web-side/index.html` | 2 | `Close`, `Open` |
| `notebook` | `[complexo]` | `web-side/index.html` | 2 | `togglemenu` |
| `notifycall` | `[complexo]` | `web-side/index.html` | 4 | `New`, `Open`, `Phone`, `Waypoint` |
| `oxmysql` | `[system]` | `web/build/index.html` | 2 | `loadResource`, `openUI` |
| `painel` | `[complexo]` | `web-side/index.html` | 9 | `open` |
| `pma-voice` | `[system]` | `ui/index.html` | 1 | — |
| `police` | `[complexo]` | `web-side/index.html` | 4 | `closeSystem`, `openSystem` |
| `postit` | `[complexo]` | `web-side/index.html` | 0 | `Remove`, `Show`, `Update` |
| `propertys` | `[complexo]` | `web-side/index.html` | 5 | `Hide`, `Request`, `Show`, `Weight` |
| `races` | `[complexo]` | `web-side/index.html` | 0 | `Checkpoint`, `Display`, `Progress`, `Ranking` |
| `radial` | `[complexo]` | `web-side/ui.html` | 2 | — |
| `radio` | `[complexo]` | `web-side/index.html` | 3 | `Radio` |
| `request` | `[complexo]` | `web-side/index.html` | 2 | `Open`, `U`, `Y` |
| `screenshot` | `[system]` | `dist/ui.html` | 0 | — |
| `service` | `[complexo]` | `web-side/index.html` | 4 | `Update`, `closeSystem`, `openSystem` |
| `shops` | `[complexo]` | `web-side/index.html` | 5 | `hideNUI`, `showNUI` |
| `showme` | `[complexo]` | `web-side/index.html` | 0 | `Remove`, `Show`, `Update` |
| `skinshop` | `[complexo]` | `web-side/index.html` | 5 | `open` |
| `slotmachine` | `[complexo]` | `web-side/index.html` | 0 | `Hide`, `Show` |
| `smartphone` | `[system]` | `index.html` | 2 | — |
| `sounds` | `[system]` | `web-side/index.html` | 0 | — |
| `spawn` | `[complexo]` | `web-side/index.html` | 5 | `Close`, `Location`, `Spawn` |
| `stormfy` | `[complexo]` | `dist/index.html` | 0 | — |
| `t3_lockpick` | `[complexo]` | `html/index.html` | 3 | `startLockpick` |
| `target` | `[complexo]` | `web-side/index.html` | 2 | `closeTarget`, `leftTarget`, `openTarget`, `validTarget` |
| `taskbar` | `[complexo]` | `web-side/index.html` | 2 | `Open` |
| `tattooshop` | `[complexo]` | `web-side/index.html` | 5 | — |
| `tencode` | `[complexo]` | `web-side/index.html` | 2 | — |
| `vehmenu` | `[complexo]` | `web-side/index.html` | 2 | — |
| `warehouse` | `[complexo]` | `web-side/index.html` | 5 | `hideMenu`, `showMenu`, `updateWeight` |
| `xsound` | `[system]` | `html/index.html` | 2 | — |

## Bundles minificados

As NUIs de `bank`, `barbershop`, `chat`, `engine`, `spawn` (e as de `pma-voice` e `screenshot` em `[system]`) usam JavaScript compilado/minificado (por exemplo `chunk-vendors.*.js`). O código-fonte original (Vue ou similar) **não está no repositório**, então mudar essas interfaces exige editar o bundle ou reconstruí-lo a partir de uma fonte que não está disponível.

O `vehmenu` traz um `web-side.zip` ao lado da pasta `web-side/`. O uso do zip não foi identificado.

Ver também: [Desenvolvimento de NUI](../development/nui-development.md).
