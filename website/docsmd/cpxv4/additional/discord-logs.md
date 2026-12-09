# Logs do Discord (webhooks)

O servidor pode mandar um aviso para canais do Discord sempre que algo importante acontece: alguém entra ou sai, um admin usa um comando, um jogador mata outro, alguém mexe no baú da polícia. Esses avisos são enviados por **webhooks**, e a lista de webhooks fica em [`resources/vrp/config/Discord.lua`](../../resources/vrp/config/Discord.lua).

Esta página explica como o sistema funciona, o que cada chave registra e como configurar tudo, inclusive os logs que hoje **não funcionam** mesmo com a URL preenchida.

::: tip Resumo rápido
1. Crie um webhook em cada canal de log no Discord.
2. Cole as URLs na tabela `Discords` (ou, melhor, em convars do `server.cfg`, ver [Proteger as URLs](#proteger-as-urls)).
3. Acrescente as chaves que faltam (`Admin`, `Entrou`) e o handler de `discordLogs`.
4. Reinicie o `vrp` e teste entrando e saindo do servidor.
:::

## Como funciona

O arquivo tem duas partes: a tabela `Discords`, que liga um **nome de log** (a chave) a uma **URL de webhook**, e um handler do evento `Discord`, que monta a mensagem e envia.

```lua
Discords = {
    ["Connect"] = "",
    ["Disconnect"] = "",
    ["Airport"] = "",
    ["Deaths"] = "",
    ["Police"] = "",
    ["Paramedic"] = "",
    ["Gemstone"] = "",
    ["Login"] = ""
}

AddEventHandler("Discord",function(Hook,Message,Color)
    PerformHttpRequest(Discords[Hook],function(err,text,headers) end,"POST",json.encode({
        username = ServerName,
        embeds = { { color = Color, description = Message } }
    }),{ ["Content-Type"] = "application/json" })
end)
```

Qualquer script do servidor pode gerar um log com:

```lua
TriggerEvent("Discord", "Chave", "Texto da mensagem", Cor)
```

| Parâmetro | O que é |
|---|---|
| `Hook` | A chave da tabela `Discords`. Escolhe para qual canal a mensagem vai |
| `Message` | O texto do log. Aceita o markdown do Discord (`**negrito**`, `\n` para quebrar linha) |
| `Color` | A cor da barra lateral do embed, em número **decimal** (ver [Cores](#cores-dos-embeds)) |

```mermaid
flowchart LR
    A["Script do servidor<br/>TriggerEvent('Discord', 'Admin', msg, cor)"] --> B["Handler em vrp/config/Discord.lua"]
    B --> C{"Discords['Admin']"}
    C -->|URL preenchida| D["PerformHttpRequest POST"]
    D --> E["Canal do Discord"]
    C -->|vazia ou inexistente| F["Nada chega ao Discord"]
```

O nome que aparece como autor da mensagem é o `ServerName`, definido em [`vrp/config/Global.lua`](../../resources/vrp/config/Global.lua) (no repositório: `Complexo - Ato 2`).

::: info Por que fica em `config/`
O `fxmanifest.lua` do vRP carrega `config/*` **tanto no servidor quanto no client**. O envio funciona porque roda no servidor, mas isso também significa que o arquivo é baixado por todos os jogadores. Ver [Proteger as URLs](#proteger-as-urls).
:::

## Passo 1: criar os webhooks no Discord

Faça isto uma vez para cada canal de log:

1. No Discord, crie os canais que vão receber os logs, por exemplo `#log-entrada`, `#log-saida`, `#log-admin`, `#log-mortes`, `#log-bau-policia`.
2. Clique na engrenagem do canal → **Integrações** → **Webhooks** → **Novo webhook**.
3. Dê um nome (por exemplo "Logs Complexo") e clique em **Copiar URL do webhook**.
4. A URL tem este formato:

```text
https://discord.com/api/webhooks/NUMERO/TOKEN
```

::: danger A URL é uma senha
Quem tiver a URL consegue mandar qualquer mensagem no canal. Não publique a URL em repositório público, print ou script client. Se ela vazar, apague o webhook no Discord e crie outro: a URL antiga para de funcionar na hora.
:::

Você pode usar um webhook por canal (o mais organizado) ou colar a mesma URL em várias chaves para juntar tudo num canal só.

## Passo 2: preencher as chaves

Cole cada URL entre as aspas da chave correspondente:

```lua
Discords = {
    ["Connect"] = "https://discord.com/api/webhooks/.../...",
    ["Disconnect"] = "https://discord.com/api/webhooks/.../...",
    ["Deaths"] = "https://discord.com/api/webhooks/.../...",
    -- ...
}
```

Depois reinicie o vRP (ou o servidor inteiro). Como quase todos os recursos dependem do vRP, reiniciar o servidor é o caminho mais seguro.

### O que cada chave registra

| Chave | Quando dispara | Onde está no código | O que a mensagem mostra |
|---|---|---|---|
| `Connect` | O personagem termina de carregar no servidor | [`vrp/modules/base.lua`](../../resources/vrp/modules/base.lua) | Source, passaporte e IP do jogador |
| `Disconnect` | O jogador sai (evento `playerDropped`) | [`vrp/modules/base.lua`](../../resources/vrp/modules/base.lua) | Source, passaporte, vida, colete, coordenadas e motivo da saída |
| `Deaths` | Um jogador mata outro (fora de buckets de arena, ≥ 900000) | [`player/server-side/core.lua`](../../resources/[complexo]/player/server-side/core.lua) | Passaporte de quem matou e de quem morreu |
| `Gemstone` | Admin usa `/addgem` ou `/remgem` | [`admin/server-side/core.lua`](../../resources/[complexo]/admin/server-side/core.lua) | Admin, passaporte alvo, quantidade de gemas e IP do admin |
| `Police` | Alguém guarda ou retira item do **baú da polícia** | [`chest/server-side/core.lua`](../../resources/[complexo]/chest/server-side/core.lua) e [`inventory/server-side/core.lua`](../../resources/[complexo]/inventory/server-side/core.lua) | Passaporte e item/quantidade guardado ou retirado |
| `Paramedic` | Alguém guarda ou retira item do **baú do hospital** | Mesmos arquivos acima | Passaporte e item/quantidade |
| `Airport` | **Nunca.** Nenhum script usa essa chave | — | — |
| `Login` | **Nunca.** Nenhum script usa essa chave | — | — |

::: tip Baús: a chave é o nome do baú
Os logs de baú usam como chave o **nome do baú**. Por isso `Police` e `Paramedic` são logs de baú, não de ações policiais ou médicas. Para ligar o log de outro baú, veja [Logs de outros baús](#logs-de-outros-baús).
:::

## Logs que não chegam (e como consertar)

O código dispara alguns logs que **não chegam ao Discord**, mesmo com tudo preenchido. São três casos.

### 1. Comandos de admin (chave `Admin`)

O recurso `admin` registra 27 comandos com a chave `Admin`, mas essa chave **não existe** na tabela. Sem ela, `Discords["Admin"]` é `nil` e o envio falha.

Comandos registrados: `clearinv`, `clearchest`, `blips`, `god`, `goda`, `item`, `item2`, `delete`, `nc`, `kick`, `ban`, `unban`, `al`, `unal`, `tpcds`, `ungroup`, `tptome`, `tpto`, `tuning`, `fix`, `id`, `announce`, `kickall`, `save` e `itemall`.

**Como consertar:** acrescente a chave.

```lua
Discords = {
    ["Admin"] = "https://discord.com/api/webhooks/.../...",
    -- ...
}
```

### 2. Login e prisões/multas (evento `discordLogs`)

Três lugares disparam um evento **diferente**, `discordLogs`, que nenhum script escuta:

| Chave | Quando | Onde |
|---|---|---|
| `Entrou` | Personagem carrega (inclui o nome do personagem) | [`vrp/modules/base.lua`](../../resources/vrp/modules/base.lua) |
| `Police` | Policial prende alguém (serviços e multa) | [`police/server-side/core.lua`](../../resources/[complexo]/police/server-side/core.lua) |
| `Police` | Policial aplica multa | [`police/server-side/core.lua`](../../resources/[complexo]/police/server-side/core.lua) |

**Como consertar:** no fim de `vrp/config/Discord.lua`, faça `discordLogs` repassar para o mesmo envio:

```lua
AddEventHandler("discordLogs",function(Hook,Message,Color)
    TriggerEvent("Discord",Hook,Message,Color)
end)
```

E acrescente a chave `Entrou`:

```lua
Discords = {
    ["Entrou"] = "https://discord.com/api/webhooks/.../...",
    -- ...
}
```

::: warning Prisões e baú no mesmo canal
Com esse handler, prisões e multas usam a chave `Police`, a mesma do baú da polícia, e vão para o mesmo canal. Para separar, troque `"Police"` por `"Prison"` nas duas chamadas de `discordLogs` em `police/server-side/core.lua` e crie a chave `["Prison"]`.
:::

### 3. Webhook dentro do `player` (client)

[`player/client-side/core.lua`](../../resources/[complexo]/player/client-side/core.lua) tem **outra** tabela `Discords`, com a chave `Entrou` preenchida com uma URL real, e outro handler `Discord`. Esse arquivo roda no **client**: o servidor nunca usa essa tabela, e a URL fica visível para qualquer jogador.

**Como consertar:** apague esse bloco (a tabela `Discords` e o `AddEventHandler("Discord", ...)` logo abaixo) e **apague o webhook no Discord**, porque a URL já foi exposta. Use a chave `Entrou` do servidor, como no item 2.

## Logs de outros baús

Os baús de organização ficam na tabela `chests` do banco. O log só é enviado quando a coluna `logs` vale `1`:

| name | perm | logs (padrão) |
|---|---|---|
| `Police` | `Police` | 1 |
| `Paramedic` | `Paramedic` | 1 |
| `BurgerShot`, `PizzaThis`, `UwuCoffee`, `BeanMachine` | o próprio nome | 0 |
| `Ballas`, `Families`, `Vagos`, `Aztecas`, `Bloods`, `Triads`, `Razors` | o próprio nome | 0 |
| `Mechanic` | `Mechanic` | 0 |

Para ligar o log do baú dos Ballas, por exemplo:

1. Ative a coluna no banco:

```sql
UPDATE chests SET logs = 1 WHERE name = 'Ballas';
```

2. Crie a chave com **o mesmo nome do baú**:

```lua
Discords = {
    ["Ballas"] = "https://discord.com/api/webhooks/.../...",
    -- ...
}
```

Os baús de gerência do inventário (modo `Manager`) sempre enviam log, com a chave `Manager:<grupo>`, por exemplo `Manager:Ballas`. Para recebê-los, crie a chave com esse nome exato: `["Manager:Ballas"] = "..."`.

Baús pessoais, de evidências e bandejas (`trayShot`, `trayPizza`…) não geram log.

## Cores dos embeds

A cor vai em decimal. As cores usadas hoje:

| Decimal | Hex | Usada em |
|---|---|---|
| `3092790` | <span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#2f3136;vertical-align:middle"></span> `#2F3136` | Connect, Disconnect, Deaths, Gemstone |
| `3553599` | <span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#36393f;vertical-align:middle"></span> `#36393F` | Admin |
| `3042892` | <span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#2e6e4c;vertical-align:middle"></span> `#2E6E4C` | Baú: guardou |
| `9317187` | <span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:#8e2b43;vertical-align:middle"></span> `#8E2B43` | Baú: retirou |

Para usar outra cor, converta o hex para decimal. No Lua dá para escrever direto em hexadecimal, que é igual:

```lua
TriggerEvent("Discord","Admin","Mensagem",0xFF5555) -- vermelho
```

## Proteger as URLs

Como `config/*` do vRP é enviado aos jogadores, **toda URL colada em `Discord.lua` pode ser lida por eles**. E se o repositório for público, ela também fica visível no GitHub. O jeito mais seguro é guardar as URLs em **convars de servidor** no `server.cfg` (que já está no `.gitignore`) e ler com `GetConvar`.

**1. No `server.cfg`**, use `set` (nunca `setr` ou `sets`, que mandam o valor para os clients):

```ini
set discord_connect    "https://discord.com/api/webhooks/.../..."
set discord_disconnect "https://discord.com/api/webhooks/.../..."
set discord_admin      "https://discord.com/api/webhooks/.../..."
set discord_deaths     "https://discord.com/api/webhooks/.../..."
set discord_entrou     "https://discord.com/api/webhooks/.../..."
set discord_police     "https://discord.com/api/webhooks/.../..."
set discord_paramedic  "https://discord.com/api/webhooks/.../..."
set discord_gemstone   "https://discord.com/api/webhooks/.../..."
```

**2. Substitua o conteúdo de `vrp/config/Discord.lua`** por:

```lua
-----------------------------------------------------------------------------------------------------------------------------------------
-- DISCORDS (as URLs ficam no server.cfg; aqui só os nomes das convars)
-----------------------------------------------------------------------------------------------------------------------------------------
local Convars = {
	["Connect"] = "discord_connect",
	["Disconnect"] = "discord_disconnect",
	["Admin"] = "discord_admin",
	["Deaths"] = "discord_deaths",
	["Entrou"] = "discord_entrou",
	["Police"] = "discord_police",
	["Paramedic"] = "discord_paramedic",
	["Gemstone"] = "discord_gemstone"
}

if not IsDuplicityVersion() then return end -- o resto só roda no servidor
-----------------------------------------------------------------------------------------------------------------------------------------
-- DISCORD
-----------------------------------------------------------------------------------------------------------------------------------------
AddEventHandler("Discord",function(Hook,Message,Color)
	local Url = Convars[Hook] and GetConvar(Convars[Hook],"") or ""
	if Url == "" then return end -- chave sem webhook: ignora sem erro

	PerformHttpRequest(Url,function(err,text,headers) end,"POST",json.encode({
		username = ServerName,
		embeds = { { color = Color, description = Message } }
	}),{ ["Content-Type"] = "application/json" })
end)

AddEventHandler("discordLogs",function(Hook,Message,Color)
	TriggerEvent("Discord",Hook,Message,Color)
end)
```

Essa versão:

- tira as URLs do código e do client;
- já inclui as chaves `Admin` e `Entrou` e o handler de `discordLogs`;
- ignora chaves sem webhook, em vez de tentar enviar para uma URL vazia.

Para ligar um baú novo, acrescente uma linha em `Convars` (por exemplo `["Ballas"] = "discord_ballas"`) e a convar correspondente no `server.cfg`.

::: warning Já publicou alguma URL?
Trocar o arquivo não apaga a URL do histórico do Git. Se alguma URL real já foi enviada para o GitHub, apague o webhook no Discord e crie outro.
:::

## Testar

| Log | Como testar |
|---|---|
| `Connect` / `Entrou` | Entre no servidor e escolha o personagem |
| `Disconnect` | Saia do jogo |
| `Admin` | Use um comando de admin, por exemplo `/god` |
| `Gemstone` | `/addgem` em você mesmo |
| `Deaths` | Um jogador mata outro (fora de arena) |
| `Police` / `Paramedic` | Guarde um item no baú da organização |

Se nada chegar:

- Confira se a URL está completa e entre aspas, sem espaço no começo ou no fim.
- Veja no console do servidor se aparece erro de `PerformHttpRequest`.
- Confirme que a chave usada pelo script existe **com a mesma grafia** (maiúsculas contam: `Police` ≠ `police`).
- Teste a URL fora do jogo, com `curl`:

```bash
curl -H "Content-Type: application/json" -d "{\"content\":\"teste\"}" "URL_DO_WEBHOOK"
```

Se o `curl` funciona e o jogo não, o problema está na chave ou no handler. Se o `curl` também falha, o webhook foi apagado ou a URL está errada.

## Ver também

- [Integrações](../configuration/integrations.md): outros serviços externos (smartphone, STORMFYAPI, screenshot)
- [Segurança](../operations/security.md): outros valores sensíveis no repositório
- [Configuração global do vRP](../configuration/vrp-global.md): `ServerName` e outras configs
