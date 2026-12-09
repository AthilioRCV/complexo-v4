# Framework vRP

Caminho: [`resources/vrp`](../../resources/vrp). O manifest declara `version "1.6.1"`, `author "ImagicTheCat"`, `lua54 "yes"` e duas chaves não padrão (`Athilio "yes"`, `creator "no"`). O código segue o estilo das bases "Creative" de vRP (nomes como `Passport`, `Datatable`, tabela `Creative`); o `readme.lua` cita "Creative Network" na seção do banco.

## Arquivos

| Pasta | Carregado em | Conteúdo |
|---|---|---|
| `config/` | client **e** servidor | `Global.lua`, `Groups.lua`, `Item.lua`, `Vehicle.lua`, `Rewards.lua`, `Native.lua`, `Discord.lua` |
| `lib/` | `Utils.lua` em client e servidor; o resto via `module()` | `Proxy.lua`, `Tunnel.lua`, `Tools.lua`, `Utils.lua`, `db.sql` |
| `modules/` | servidor (ordem explícita no manifest) | Ver tabela abaixo |
| `client/` | client | `base.lua`, `gui.lua`, `iplloader.lua`, `noclip.lua`, `objects.lua`, `playanim.lua`, `player.lua`, `vehicles.lua` |
| `stream/` | — | Assets |

### Módulos de servidor (na ordem do manifest)

| Módulo | Responsabilidade observada |
|---|---|
| `vrp.lua` | Cria `vRP`/`tvRP`, registra `Proxy.addInterface("vRP", vRP)` e `Tunnel.bindInterface("vRP", tvRP)`; `vRP.Request` (via Tunnel `request`), `vRP.Revive` (via Tunnel `survival`, ausente); chamados do smartphone |
| `base.lua` | `Sources`, `Characters`, `GlobalState["Players"]`; `Prepare`/`Query`; identidade (`Identities`, `Account`, `Banned`); conexão após a fila (`Queue:Connecting`); escolha de personagem (`CharacterChosen`); desconexão e salvamento do `Datatable`; recompensas do rolepass |
| `drugs.lua` | Timers de efeito (maconha, químicos, álcool) |
| `groups.lua` | Grupos, permissões, serviço. Ver [Grupos e permissões](../configuration/groups-and-permissions.md) |
| `identity.lua` | Identidade, prisão, nome, telefone, placa, gems, slots de personagem, geradores de placa/telefone |
| `inventory.lua` | Itens, peso, slots, baús; cache `srvData` de `entitydata`; evento `SaveServer` |
| `medic.lua` | Plano médico (usa a coluna `characters.medicplan`, ausente dos SQLs) |
| `money.lua` | Banco, multas e pagamentos (`PaymentBank`, `PaymentMoney`, `PaymentDirty`, `PaymentFull`, `PaymentGems`) |
| `party.lua` | Grupos de jogadores (`create`, `add`, `rem`, `leave`, `party`) |
| `rolepass.lua` | Rolepass |
| `player.lua` | **Ofuscado (Luraph v13.6.7).** Conteúdo não documentável |
| `premium.lua` | Premium (30 dias por renovação) |
| `spotify.lua` | Assinatura "Spotify" (usa a coluna `accounts.spotify`, ausente dos SQLs) |
| `prepare.lua` | Todas as queries preparadas do núcleo + limpeza de `playerdata`/`entitydata` vazios no start |
| `queue.lua` | Fila de conexão |
| `vehicles.lua` | Evento `CleanVehicle` |
| `blackout.lua` | `vRP.Blackout` (GlobalState) |
| `salary.lua` | Pagamento de salário |

## Estado em memória

| Estrutura | Onde | Conteúdo |
|---|---|---|
| `Sources[Passport] = source` | `base.lua` | Passaporte → source |
| `Characters[source]` | `base.lua` | Dados do personagem carregado (`id`, `bank`, `sex`, `blood`, `prison`, `fines`, `phone`, `serial`, `name`, `name2`, `license`, `gems`, `rolepass`, `premium`, `spotify`, `discord`, `chars`) e `table` (o **Datatable**) |
| `GlobalState["Players"]` | `base.lua` | `{ [source] = Passport }` replicado |
| `srvData[Key]` | `inventory.lua` | Cache de `entitydata` com `timer = 180` (minutos) |

O **Datatable** é um JSON salvo em `playerdata` com `dkey = "Datatable"`. Guarda pelo menos `Inventory`, `Skin`, `Health`, `Armour`, `Pos` e `slotItems` (zerado ao desconectar).

## Ciclo de vida do jogador

```mermaid
sequenceDiagram
    participant C as Client
    participant Q as queue.lua
    participant B as base.lua
    participant S as spawn
    participant DB as banco
    C->>Q: playerConnecting
    Q->>B: Queue:Connecting (source, ids, deferrals)
    B->>DB: accounts/Account, banneds/GetBanned
    B-->>C: deferrals.done()
    C->>S: escolhe/cria personagem (NUI)
    S->>B: vRP.CharacterChosen(source, Passport, Model?)
    B->>DB: characters/Person + playerdata Datatable
    B->>B: TriggerEvent("CharacterChosen", Passport, source)
    Note over B: Disconnect: salva Health/Armour/Pos no Datatable
    C-->>B: playerDropped
    B->>DB: playerdata/SetData (Datatable)
    B->>B: TriggerEvent("Disconnect", Passport, source)
```

O módulo `groups.lua` coloca em serviço os grupos do jogador no evento `Connect`. Esse evento **não é disparado em nenhum arquivo legível**; deve vir do `player.lua` ofuscado. **Não confirmado.**

## Proxy e Tunnel

### Proxy (servidor ↔ servidor, ou client ↔ client)

`lib/Proxy.lua`. `Proxy.addInterface(nome, tabela)` registra o evento local `<nome>:proxy`. `Proxy.getInterface(nome)` devolve uma tabela em que cada chamada dispara esse evento e espera a resposta em `<nome>:<recurso>:proxy_res`.

```lua
local Proxy = module("vrp","lib/Proxy")
vRP = Proxy.getInterface("vRP")

local Passport = vRP.Passport(source)   -- espera o retorno
vRP._GiveBank(Passport, 100)            -- prefixo "_": não espera retorno
```

### Tunnel (client ↔ servidor)

`lib/Tunnel.lua`. `Tunnel.bindInterface(nome, tabela)` registra o **evento de rede** `<nome>:tunnel_req`. `Tunnel.getInterface(nome)` devolve uma tabela que dispara esse evento no outro lado e espera `<nome>:<recurso>:tunnel_res`.

```lua
-- servidor
Creative = {}
Tunnel.bindInterface("meurecurso", Creative)
function Creative.Comprar(Item)
    local source = source
    local Passport = vRP.Passport(source)
    -- validar tudo aqui
end

-- client
vSERVER = Tunnel.getInterface("meurecurso")
local ok = vSERVER.Comprar("water")
```

No servidor, o primeiro argumento de uma chamada Tunnel para o client é o `source` de destino (`vCLIENT.Funcao(source, ...)`). Um `source` negativo ou o prefixo `_` não espera resposta.

> **Segurança:** como `<nome>:tunnel_req` é evento de rede, **qualquer client pode chamar qualquer função de uma interface Tunnel do servidor, com quaisquer argumentos**. Cada `function Creative.X` precisa validar o passaporte, a permissão e os valores recebidos. Ver [Segurança](../operations/security.md#interfaces-tunnel-e-eventos-de-rede).

## API

A lista completa de funções está em [Referência da API vRP](../development/api-reference.md).

## Limites desta análise

- `modules/player.lua` é ofuscado. Pelo `readme.lua`, ele deve conter funções como `UpgradeHunger`, `GetHealth`, `SaveTemporary` e `GetExperience`, além de, possivelmente, o disparo do evento `Connect` e as queries `accounts/updateWhitelist`, `characters/updateSex` e `vehicles/updateVehiclesTaxHalf`, que são chamadas mas não preparadas em código legível (as chamadas a `vehicles/setVehicleDismantle` estão comentadas). **Não confirmado.**
- `config/Global.lua` define variáveis sem leitor no código legível (`CombatLogMinutes`, `SpawnCoords`, `WipeBackpackDeath`, `CleanDeathInventory`, `ConsumeHunger`, `ConsumeThirst`, `CooldownHungerThrist`). Podem ser lidas pelo `player.lua`.
