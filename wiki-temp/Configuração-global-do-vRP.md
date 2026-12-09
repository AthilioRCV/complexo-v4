# Configuração global do vRP

Os arquivos de [`resources/vrp/config/`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/vrp/config) são carregados no **client e no servidor** (manifest do vRP: `config/*` em `client_scripts` e `server_scripts`). Qualquer valor colocado aí também vai para os clients.

| Arquivo | Conteúdo |
|---|---|
| `Global.lua` | Opções gerais (tabela abaixo) |
| `Groups.lua` | Grupos, hierarquias e salários. Ver [Grupos e permissões](Grupos-e-permissões) |
| `Item.lua` | Lista local de ~400 itens e funções de consulta (`itemName`, `itemWeight`, `itemType`, `itemMaxAmount` etc.) |
| `Vehicle.lua` | Lista local de veículos e `VehicleIndexByName` |
| `Rewards.lua` | Recompensas diárias do rolepass (31 dias) |
| `Native.lua` | Funções utilitárias de carregamento (`LoadModel`, `LoadAnim`, `LoadTexture`…) |
| `Discord.lua` | Webhooks por categoria e o handler do evento `Discord` |
| `inventory/` | ~757 imagens de itens (`.png`) |

## Global.lua

A coluna *Usado em* lista os arquivos **legíveis** que leem a variável. "Nenhum legível" pode significar que o uso está no `modules/player.lua` (ofuscado) ou que a variável não é usada.

| Chave | Valor padrão | Usado em | Efeito comprovado | Pode alterar? |
|---|---|---|---|---|
| `UsableF7` | `true` | `vrp/client/base.lua` | Condição de `PassportEnable()` no client (o nome da variável sugere a tecla F7; o efeito visual requer validação) | Sim |
| `Whitelisted` | `true` | `vrp/modules/base.lua` | Exige `accounts.whitelist` verdadeiro para conectar | Sim |
| `CombatLogMinutes` | `3` | Nenhum legível | Não confirmado | Requer validação |
| `SalarySeconds` | `1800` | `vrp/modules/salary.lua` | Intervalo do salário (30 min). O laço verifica a cada 60 s | Sim |
| `BannedText` | `"Banido"` | `vrp/modules/base.lua` | Mensagem para conta banida | Sim |
| `ServerName` | `"Complexo - Ato 2"` | `base.lua`, `Discord.lua`, `player/client-side/core.lua` | Nome do mapa/tipo de jogo e nome dos webhooks | Sim |
| `ReleaseText` | texto | `vrp/modules/base.lua` | Mensagem de whitelist, seguida do ID da conta | Sim |
| `SpawnCoords` | `vec3(-1192.2,-1513.12,4.36)` | Nenhum legível | Não confirmado | Requer validação |
| `BackPrison` | `vec3(1841.62,2585.94,46.02)` | `vrp/modules/identity.lua` | Local de saída da prisão | Sim |
| `BackpackWeightDefault` | `30` | `vrp/modules/inventory.lua` | Peso padrão da mochila | Sim |
| `WipeBackpackDeath` | `true` | Nenhum legível | Não confirmado | Requer validação |
| `NewItemIdentity` | `true` | `vrp/modules/base.lua` | Dá o item `identity-<passaporte>` ao criar personagem | Sim |
| `CleanDeathInventory` | `true` | Nenhum legível | Não confirmado | Requer validação |
| `BlackoutTime` | `600000` | `vrp/modules/blackout.lua` | Duração do blackout (ms) | Sim |
| `BlackoutText` | texto | `vrp/modules/blackout.lua` | Notificação de fim do blackout | Sim |
| `BaseMode` | `"steam"` | `vrp/modules/base.lua` | Prefixo de identificador usado como "license" da conta. Ver abaixo | **Não**, sem migrar o banco |
| `ConsumeHunger` / `ConsumeThirst` | `1` / `1` | Nenhum legível | Não confirmado | Requer validação |
| `CooldownHungerThrist` | `90000` | Nenhum legível | Não confirmado | Requer validação |
| `Maintenance` | `false` | `vrp/modules/base.lua` | Liga o modo manutenção | Sim |
| `MaintenanceText` | texto | `vrp/modules/base.lua` | Mensagem de manutenção | Sim |
| `MaintenanceLicenses` | `{ ["SUA STEAM HEX"] = true }` | `vrp/modules/base.lua` | Identidades liberadas na manutenção (valor de exemplo) | Sim |
| `CharacterItens` | `water=3`, `sandwich=5`, `cellphone=1`, `dollars=5000` | `vrp/modules/base.lua` | Itens do personagem novo | Sim |
| `GroupBlips` | `Police`, `Comanf`, `Paramedic` | `vrp/modules/groups.lua` | Grupos que ganham blip ao entrar em serviço | Sim |
| `ClientState` | `Police`, `Comanf`, `Mechanic`, `Paramedic` | `vrp/modules/groups.lua`, `garages` | Grupos espelhados em state bag do jogador (`Player(src).state[Grupo]`) | Sim |
| `StartClothes` | roupas por modelo (`mp_m_freemode_01`, `mp_f_freemode_01`) | `vrp/modules/base.lua` | Roupas do personagem novo | Sim |
| `Lang` | 4 textos | `vrp/modules/queue.lua` | Textos da fila (`Join`, `Connecting`, `Position`, `Error`) | Sim |
| `Queue` | `Max = 2048` etc. | Nenhum efetivo | `queue.lua` usa uma tabela local própria | Sem efeito |

`ClientState` lista `Mechanic`, mas não existe grupo `Mechanic` em `Groups.lua`. **Não confirmado.**

## BaseMode e identificadores

`vRP.Identities(source)` (em `modules/base.lua`) percorre os identificadores do jogador e devolve a parte depois de `:` do primeiro que contém `BaseMode`. Com `"steam"`, o valor é o Steam hex. Esse valor é gravado como:

- `accounts.license` (conta, whitelist, gems, premium);
- `characters.license` (personagens da conta);
- `banneds.license` (banimentos);
- chave de `MaintenanceLicenses`.

Por isso trocar `BaseMode` (por exemplo para `license`) **desliga todas as contas existentes**, que passam a não ser encontradas. A fila (`queue.lua`) também exige um identificador Steam (`steamRunning`) e usa a Steam para buscar prioridade, independentemente do `BaseMode`.
