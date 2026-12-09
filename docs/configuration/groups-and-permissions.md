# Grupos e permissões

Existem **dois sistemas de permissão independentes**:

| Sistema | Onde se configura | Para quê |
|---|---|---|
| ACE do FXServer | `server.cfg` (`add_ace`, `add_principal`) | Comandos nativos do FXServer. O `server.cfg` dá `command allow` ao grupo ACE `admin` |
| Grupos vRP | `resources/vrp/config/Groups.lua` + tabela `entitydata` | Tudo que os recursos verificam com `vRP.HasGroup`, `vRP.HasPermission` e `vRP.HasService` |

Estar no grupo ACE `admin` **não** dá acesso aos comandos do recurso `admin`, que checam o grupo vRP `Admin`.

## Como o vRP guarda os membros

Os membros de cada grupo ficam em `entitydata`, na chave `Permissions:<Grupo>`, como JSON `{"<passaporte>": <nível>}`:

```json
{"1": 1, "57": 3}
```

O nível é o índice na `Hierarchy` do grupo: **1 é o topo**. O seed dos dois SQLs cria `Permissions:Admin` = `{"1":1}` (passaporte 1 como `Administrador`).

O vRP mantém essas chaves em cache (`srvData` em `modules/inventory.lua`) e só grava no banco depois de 180 ciclos de 60 s sem acesso ou no evento `SaveServer`. `vRP.SetPermission` e `vRP.RemovePermission` gravam na hora.

## Funções

Todas em `resources/vrp/modules/groups.lua`:

| Função | Comportamento observado |
|---|---|
| `vRP.HasPermission(Passport, Grupo, Nível?)` | Verdadeiro se o passaporte está em `Permissions:<Grupo>` e, se `Nível` vier, o nível dele é `<= Nível` |
| `vRP.HasGroup(Passport, Grupo, Nível?)` | Igual, mas aceita qualquer grupo listado em `Parent` do grupo pedido |
| `vRP.HasService(Passport, Grupo)` | Verdadeiro se o passaporte está **em serviço** em algum grupo de `Parent` |
| `vRP.SetPermission(Passport, Grupo, Nível?, Modo?)` | Define o nível (sem nível = último da hierarquia). Com `Modo = "Demote"` soma 1 ao índice (rebaixa); com outro modo subtrai 1 (promove). Coloca o jogador em serviço |
| `vRP.RemovePermission(Passport, Grupo)` | Remove do grupo e tira de serviço |
| `vRP.ServiceToggle / ServiceEnter / ServiceLeave` | Entrar/sair de serviço: state bag (`ClientState`), blip (`GroupBlips`), salário |
| `vRP.NumPermission(Grupo)` | Lista `{Passaporte = source}` dos jogadores online no grupo e a contagem |
| `vRP.GetUserType(Passport, Type)` | Primeiro grupo com `Type` igual ao pedido em que o passaporte está |
| `vRP.Hierarchy(Grupo)` / `vRP.GetUserHierarchy(Passport, Grupo)` | Lista de cargos / nível do jogador |

Ao promover (modo diferente de `Demote`), o código só limita o **máximo** do índice. Um jogador no nível 1 promovido vai para o nível 0, que não existe na hierarquia. **Inconsistência observada**; validar antes de usar promoção pelo `painel`.

### Exemplo

```lua
-- Somente Administrador (nível 1)
if vRP.HasGroup(Passport, "Admin", 1) then ... end

-- Qualquer membro de Police, Comanf ou Paramedic (Parent de "Emergency")
if vRP.HasGroup(Passport, "Emergency") then ... end
```

## Salário

`modules/salary.lua`: ao entrar em serviço num grupo com `Salary`, o jogador ganha um prazo `os.time() + SalarySeconds`. A cada 60 s o laço paga `Salary[nível]` com `vRP.GiveBank` para quem venceu o prazo e ainda tem a permissão. Sair de serviço ou desconectar cancela o prazo.

## Grupos definidos em `Groups.lua`

| Grupo | Parent (grupos aceitos) | Hierarquia (índice 1 = topo) | Salário por nível | Type |
|---|---|---|---|---|
| `HeliPriv` | `HeliPriv` | Piloto | — | — |
| `Creator` | `Creator` | Staff > Creators | 1, 1500 | `Work` |
| `Emergency` | `Police`, `Comanf`, `Paramedic` | Chefe | — | — |
| `Restaurants` | `Pearls` | Chefe | — | — |
| `Admin` | `Admin` | Administrador > Moderador > Suporte | — | — |
| `Premium` | `Premium` | Platina > Ouro > Prata > Bronze | 2500, 2250, 2000, 1750 | — |
| `Spotify` | `Spotify` | Ouvinte | — | — |
| `OAB` | `OAB` | Juridico | 1750 | `Work` |
| `Paramedic` | `Paramedic` | Chefe > Gerente > Membro | 4500, 4250, 4000 | `Work` |
| `Police` | `Police` | Chefe > Gerente > Membro | 4500, 4250, 4000 | `Work` |
| `Civil` | `Civil`, `Police` | Chefe > Gerente > Membro | 4500, 4250, 4000 | `Work` |
| `Comanf` | `Comanf` | Chefe > Gerente > Membro | 4500, 4250, 4000 | `Work` |
| `APH` | `APH` | Chefe > Gerente > Membro | — | `Work` |
| `Harmony` | `Harmony` | Chefe > Gerente > Membro | 3500, 3250, 3000 | `Work` |
| `Ottos` | `Ottos` | Chefe > Gerente > Membro | 3500, 3250, 3000 | `Work` |
| `Dk` | `Dk` | Chefe > Gerente > Membro | 3500, 3250, 3000 | `Work` |
| `Pearls` | `Pearls` | Chefe > Gerente > Membro | — | `Work` |
| `BackpackSell` | `BackpackSell` | Chefe > Gerente > Membro | — | `Work` |
| `Chiliad` | `Chiliad` | Chefe > Gerente > Membro | — | `Work` |
| `Families` | `Families` | Chefe > Gerente > Membro | — | `Work` |
| `Highways` | `Highways` | Chefe > Gerente > Membro | — | `Work` |
| `Vagos` | `Vagos` | Chefe > Gerente > Membro | — | `Work` |
| `GasStation` | `GasStation` | Chefe > Gerente > Membro | — | `Work` |
| `Hookies` | `Hookies` | Chefe > Gerente > Membro | — | `Work` |
| `RoadKill` | `RoadKill` | Chefe > Gerente > Membro | — | `Work` |
| `Union` | `Union` | Chefe > Gerente > Membro | — | `Work` |
| `Fishing` | `Fishing` | Chefe > Gerente > Membro | — | `Work` |
| `Resort` | `Resort` | Chefe > Gerente > Membro | — | `Work` |
| `YellowJack` | `YellowJack` | Chefe > Gerente > Membro | — | `Work` |
| `Blarneys` | `Blarneys` | Chefe > Gerente > Membro | — | `Work` |
| `Training` | `Training` | Chefe > Gerente > Membro | — | `Work` |
| `Barragem` | `Barragem` | Chefe > Gerente > Membro | — | `Work` |
| `Barragem2` | `Barragem2` | Chefe > Gerente > Membro | — | `Work` |
| `Barragem3` | `Barragem3` | Chefe > Gerente > Membro | — | `Work` |
| `Farol` | `Farol` | Chefe > Gerente > Membro | — | `Work` |
| `Parque` | `Parque` | Chefe > Gerente > Membro | — | `Work` |
| `Sandy` | `Sandy` | Chefe > Gerente > Membro | — | `Work` |
| `Petroleo` | `Petroleo` | Chefe > Gerente > Membro | — | `Work` |
| `Praia-1` | `Praia-1` | Chefe > Gerente > Membro | — | `Work` |
| `Praia-2` | `Praia-2` | Chefe > Gerente > Membro | — | `Work` |
| `Zancudo` | `Zancudo` | Chefe > Gerente > Membro | — | `Work` |
| `Bahamas` | `Bahamas` | Chefe > Gerente > Membro | — | `Work` |
| `FuriousRecords` | `FuriousRecords` | Chefe > Gerente > Membro | — | `Work` |
| `Madrazzo` | `Madrazzo` | Chefe > Gerente > Membro | — | `Work` |
| `Michael` | `Michael` | Chefe > Gerente > Membro | — | `Work` |
| `Playboy` | `Playboy` | Chefe > Gerente > Membro | — | `Work` |
| `Nashi` | `Nashi` | Chefe > Gerente > Membro | — | `Work` |
| `TheSouth` | `TheSouth` | Chefe > Gerente > Membro | — | `Work` |
| `Vineyard` | `Vineyard` | Chefe > Gerente > Membro | — | `Work` |

Observações:

- `Emergency` e `Restaurants` são **grupos de agrupamento**: não têm membros próprios e servem para `HasGroup` aceitar vários grupos de uma vez.
- `Civil` aceita `Civil` e `Police` no `Parent`.
- `Premium` tem salário (`2500`, `2250`, `2000`, `1750`) por nível.
- `Creator` tem salário `{ 1, 1500 }`: o nível 1 recebe 1 por ciclo. Parece erro de digitação. **Requer validação do mantenedor.**
- Recursos verificam nomes que **não existem** em `Groups.lua`: `Bennys`, `Bombeiro`, `Customs`, `Paramedico` (em `garages`/`inventory`), `setPolice` (em `police`) e `Mechanic` (em `ClientState`). Com esses nomes, `HasGroup` sempre devolve falso.

Para ver quais grupos cada recurso verifica, use a linha *Grupos verificados* das páginas de [recursos](../resources/index.md).
