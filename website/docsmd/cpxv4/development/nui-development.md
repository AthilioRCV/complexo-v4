# Desenvolvimento de NUI

Guia baseado no padrão dos recursos com NUI em código legível (por exemplo `tencode`, `device`, `memory`, `taskbar`, `keyboard`). Para a visão geral, ver [NUI](../architecture/nui.md).

## Estrutura

```text
meurecurso/
├── fxmanifest.lua
├── client-side/core.lua
├── server-side/core.lua
└── web-side/
    ├── index.html
    ├── css.css
    └── jquery.js
```

```lua
-- fxmanifest.lua
fx_version "bodacious"
game "gta5"
lua54 "yes"

ui_page "web-side/index.html"

client_scripts {
	"@vrp/lib/Utils.lua",
	"client-side/*"
}

server_scripts {
	"@vrp/lib/Utils.lua",
	"server-side/*"
}

files {
	"web-side/*",
	"web-side/**/*"
}
```

## Abrir e fechar

Padrão de `device/client-side/core.lua`: abre a NUI e espera o resultado.

```lua
local Results = false
local Progress = false

function Device(Seconds)
	if Progress then
		return false
	end

	Progress = true
	SetNuiFocus(true,true)
	SendNUIMessage({ name = "Open", payload = Seconds or 30 })

	while Progress do
		Wait(0)
	end

	return Results
end

RegisterNUICallback("Success",function(Data,Callback)
	Results = true
	Progress = false
	SetNuiFocus(false,false)

	Callback("Ok")
end)

RegisterNUICallback("Close",function(Data,Callback)
	Results = false
	Progress = false
	SetNuiFocus(false,false)

	Callback("Ok")
end)
```

O arquivo original usa `if not Seconds then Seconds = 30 end`; aqui foi resumido em `Seconds or 30`. A função também é exposta por export e pela interface Tunnel `device` (`Creative.Device`).

## Lado JavaScript

```js
window.addEventListener("message", function (event) {
	const { name, payload } = event.data;
	if (name === "Open") {
		// mostrar a interface
	}
});

function fechar() {
	$.post("http://meurecurso/Close", JSON.stringify({}));
}
```

O nome do recurso na URL tem que ser **exatamente** o nome da pasta. Os recursos usam `http://` ou `https://`; os dois formatos aparecem no repositório.

## Regras práticas

- **Sempre devolva o foco**: todo caminho de fechamento precisa chamar `SetNuiFocus(false,false)`. Sem isso o jogador fica preso no cursor.
- **Sempre chame `Callback(...)`** no `RegisterNUICallback`, senão o `$.post` fica pendente.
- **Não confie na NUI.** Tudo que a NUI envia passa pelo client e pode ser alterado. Valide preço, quantidade, item e permissão no servidor (`function Creative.X`), nunca só no client.
- **Bloqueios de estado**: vários recursos checam `LocalPlayer["state"]` antes de abrir (ex.: `tencode` exige `state.Police` e `state.Route < 900000`; `notifycall` bloqueia com `state.Commands` ou `state.Handcuff`). Siga o mesmo padrão quando a interface não puder abrir em certas situações.
- **Atalhos de teclado**: use `RegisterCommand` + `RegisterKeyMapping`. Teclas já usadas pela base:

| Tecla | Comando | Recurso |
|---|---|---|
| F1 | `+radial_menu` | `radial` |
| F2 | `enterNotifys` | `notifycall` |
| F3 | `enterTencodes` | `tencode` |
| F4 | `vehControl` | `vehmenu` |
| F9 | `globalFunctions` | `dynamic` |
| F10 | `emergencyFunctions` | `dynamic` |
| Alt esquerdo | `+entityTarget` | `target` |
| T | `openChat` | `chat` |
| TAB | `+shortcuts` | `inventory` |
| ' / ` (`oem_3`) | `moc` | `inventory` |
| Y / U | `Y` / `U` | `request` |
| Espaço | `jump` | `creative` |
| HOME | `cycleproximity` | `pma-voice` |
| Caps Lock | `+radiotalk` | `pma-voice` |

O jogador pode trocar essas teclas nas configurações do FiveM; os valores acima são os padrões do `RegisterKeyMapping`.

## Bundles minificados

`bank`, `barbershop`, `chat`, `engine` e `spawn` têm NUI compilada sem o código-fonte. Para alterar essas telas, você precisa do projeto original, que não está no repositório, ou editar o bundle diretamente (frágil).
