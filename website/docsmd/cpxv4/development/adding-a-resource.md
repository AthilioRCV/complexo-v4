# Adicionar um recurso

Este guia segue os padrões **observados** nos recursos de `[complexo]`. Não há guia oficial no repositório.

## 1. Criar a pasta

Coloque o recurso em `resources/[complexo]/meurecurso`. Ele sobe com `ensure [complexo]`, depois do `vrp` e de `[system]`. Se o nome da pasta tiver letras maiúsculas ou caracteres especiais, os `exports["..."]` e as URLs de NUI precisam usar o nome exato.

## 2. Manifest

```lua
fx_version "bodacious"
game "gta5"
lua54 "yes"

client_scripts {
	"@vrp/lib/Utils.lua",
	"client-side/*"
}

server_scripts {
	"@vrp/lib/Utils.lua",
	"server-side/*"
}
```

`@vrp/lib/Utils.lua` define `module()`, `async()`, `parseInt()`, `splitString()` e outras funções que os scripts usam. Para usar zonas, inclua os arquivos do `PolyZone` como o `target` faz (`@PolyZone/...`).

## 3. Servidor

```lua
-- server-side/core.lua
local Tunnel = module("vrp","lib/Tunnel")
local Proxy = module("vrp","lib/Proxy")
vRP = Proxy.getInterface("vRP")

Creative = {}
Tunnel.bindInterface("meurecurso",Creative)

function Creative.Comprar(Item)
	local source = source
	local Passport = vRP.Passport(source)
	if not Passport then
		return false
	end

	-- valide tudo: o client pode mandar qualquer valor
	if Item ~= "water" then
		return false
	end

	if vRP.PaymentFull(Passport,50) then
		vRP.GenerateItem(Passport,"water",1,true)
		return true
	end

	return false
end
```

Funções úteis estão em [Referência da API vRP](api-reference.md). Para permissões, use `vRP.HasGroup(Passport,"Grupo",Nível)` (ver [Grupos e permissões](../configuration/groups-and-permissions.md)).

## 4. Client

```lua
-- client-side/core.lua
local Tunnel = module("vrp","lib/Tunnel")
local Proxy = module("vrp","lib/Proxy")
vRP = Proxy.getInterface("vRP")

vSERVER = Tunnel.getInterface("meurecurso")

RegisterCommand("comprarAgua",function()
	if vSERVER.Comprar("water") then
		TriggerEvent("Notify","verde","Compra feita.",5000)
	end
end)
```

O evento `Notify` é usado assim em toda a base (primeiro argumento é o tipo/cor: os mais usados são `"amarelo"`, `"vermelho"`, `"verde"` e `"azul"`; depois o texto e a duração em ms), mas o handler não está em código legível. Confirme no servidor que ele funciona antes de depender dele.

## 5. Banco de dados

```lua
vRP.Prepare("meurecurso/Buscar","SELECT * FROM minha_tabela WHERE Passport = @Passport")
local Rows = vRP.Query("meurecurso/Buscar",{ Passport = Passport })
```

- Prefixe os nomes com o nome do recurso para não colidir com os do vRP.
- Crie a tabela à parte (o repositório não tem sistema de migração) e registre o SQL num arquivo `.sql` dentro do recurso.
- Para dados simples por personagem, `playerdata` já serve: `vRP.UserData(Passport,"MinhaChave")` lê; grave com `vRP.Query("playerdata/SetData",{ Passport = Passport, dkey = "MinhaChave", dvalue = json.encode(Tabela) })`.

## 6. Eventos

- Prefira Tunnel a eventos de rede soltos.
- Se usar `RegisterNetEvent` no servidor, trate o evento como entrada não confiável: qualquer client pode dispará-lo.
- Para reagir à entrada e saída de personagem, use os eventos locais do vRP: `CharacterChosen(Passport, source)` e `Disconnect(Passport, source)` (disparados em `vrp/modules/base.lua`).

## 7. Testar

1. `refresh` e `ensure meurecurso` no console do servidor.
2. Veja erros no console do servidor e no F8 do client.
3. Teste com um jogador **sem** permissão para garantir que as checagens funcionam.

## O que evitar

- Não use nomes de função genéricos no `vRP` (o `party.lua` já usa `vRP.create`, `vRP.add`, `vRP.rem`, `vRP.leave`, `vRP.party`).
- Não coloque segredos em `config/` do vRP nem em scripts client: vão para todos os jogadores.
- Não dependa dos recursos ausentes (`survival`, `ThnAC`, `helicrash`, `logs`, `[addons]`).
