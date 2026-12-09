# Organização dos recursos

## Árvore da raiz

```text
complexo-v4/
├── .github/               README, CONTRIBUTING, CODE_OF_CONDUCT e SECURITY
├── LICENSE                licença: uso gratuito, venda proibida
├── exports.lua            índice preliminar da API vRP e dos exports do bank (é Markdown, apesar da extensão)
├── server.bat             inicia artifacts\FXServer.exe
├── server.png             ícone do servidor
├── .gitignore             ignora server.cfg, cache, artifacts e [addons]
├── docs/                  versão original desta documentação
├── database/
│   └── complexo.sql       schema + seed do banco principal
└── resources/
    ├── vrp/               framework
    ├── [complexo]/        75 recursos de jogo
    ├── [system]/          8 recursos de infraestrutura
    └── [weapons]/         14 pacotes de armas
```

As pastas entre colchetes são **categorias** do FXServer: `ensure [complexo]` inicia todos os recursos dentro dela. `artifacts/` e o `server.cfg` você adiciona na sua máquina; `[addons]` é opcional.

## Padrão de um recurso de `[complexo]`

A maioria segue este padrão (observado em `bank`, `garages`, `chest`, `police` e outros):

```text
recurso/
├── fxmanifest.lua
├── client-side/
│   └── core.lua
├── server-side/
│   └── core.lua
├── shared-side/   (ou shared/)  configuração compartilhada, quando há
└── web-side/      NUI: index.html + css + js
```

Manifest típico:

```lua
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

Variações encontradas:

| Variação | Recursos |
|---|---|
| Arquivos soltos na raiz (`client.lua`, `server.lua`, `config.lua`) | `cleaner`, `chat` (`cl_chat.lua`/`sv_chat.lua`), `stormfy` |
| `shared/` em vez de `shared-side/` | `dealership`, `dynamic`, `radial` |
| NUI em `web/`, `html/` ou `dist/` | `dealership` (`web/`), `chat`/`t3_lockpick` (`html/`), `stormfy` (`dist/`) |
| Só assets / data_file | `metas`, `zn_letreiro_cpx`, todos de `[weapons]` |
| Sem manifest | `STORMFYAPI` (API Node.js) |
| `fx_version "cerulean"` | `radial` e a maioria de `[system]` |
| `vehmenu` tem um `web-side.zip` versionado ao lado da pasta `web-side/` | `vehmenu` |

Nenhum manifest de `[complexo]` declara `dependencies`. A dependência do vRP aparece só nas inclusões `@vrp/...`.

## Padrão de código servidor

Quase todo `server-side/core.lua` começa assim:

```lua
-- bank/server-side/core.lua
local Tunnel = module("vrp","lib/Tunnel")
local Proxy = module("vrp","lib/Proxy")
vRP = Proxy.getInterface("vRP")

Creative = {}
Tunnel.bindInterface("bank",Creative)
```

Quando o servidor precisa chamar o client, o recurso também cria `vCLIENT = Tunnel.getInterface("nome")`, e para as funções `tvRP` do client do vRP usa `vRPC = Tunnel.getInterface("vRP")` (23 arquivos server-side fazem isso).

A tabela exposta costuma se chamar `Creative` (63 arquivos) (herança das bases "Creative" de vRP). As funções `function Creative.Nome(...)` viram métodos que o client chama via Tunnel.

## Padrão de código client

```lua
-- bank/client-side/core.lua
local Tunnel = module("vrp","lib/Tunnel")
local Proxy = module("vrp","lib/Proxy")
vRP = Proxy.getInterface("vRP")   -- no client, aponta para o tvRP local

vSERVER = Tunnel.getInterface("bank")

RegisterNetEvent("Bank")
AddEventHandler("Bank",function()
	if vSERVER.Verify() then
		-- ...
```

Seções do código são separadas por cabeçalhos:

```lua
-----------------------------------------------------------------------------------------------------------------------------------------
-- NOME DA SEÇÃO
-----------------------------------------------------------------------------------------------------------------------------------------
```

Esses cabeçalhos foram usados como uma das fontes para descrever cada recurso.

## Conteúdo que não é código-fonte da base

| Tipo | Onde | Tratamento nesta documentação |
|---|---|---|
| `node_modules` versionado | `STORMFYAPI/node_modules` (~8 MB, ~77 pacotes de topo) | Não analisado; dependências de express/axios/mysql2 |
| Bundles web minificados | `bank`, `barbershop`, `chat`, `engine`, `spawn`, `pma-voice`, `screenshot` e outros | Não analisados linha a linha |
| Bundles JS de servidor | `smartphone/server.js`, `stormfy/server.js`, `oxmysql/dist`, `screenshot/dist` | Só configuração e superfície observável |
| Lua ofuscado (Luraph) | 15 arquivos (ver [Limitações](Limitações-conhecidas#código-ofuscado)) | Só os chamadores e o manifest |
| Assets de stream | `stream/` de vários recursos, `[weapons]`, `vrp/stream` | Só listados |
| Imagens de itens | `vrp/config/inventory` (~757 `.png`) | Só contados |
