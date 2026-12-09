# Queries preparadas

O vRP guarda queries com nome em uma tabela Lua (`vRP.Prepare(Nome, SQL)`) e as executa com `vRP.Query(Nome, Parâmetros)`, que chama `exports["oxmysql"]:query_async`. Parâmetros usam a sintaxe `@nome`.

```lua
vRP.Prepare("meurecurso/Buscar", "SELECT * FROM vehicles WHERE Passport = @Passport")
local Rows = vRP.Query("meurecurso/Buscar", { Passport = Passport })
```

Convenções observadas: nome no formato `grupo/Acao`; prazos guardados como timestamp Unix (`UNIX_TIMESTAMP() + segundos`); dados livres em JSON nas colunas `dvalue` (`playerdata`, `entitydata`).

Foram encontradas **124** chamadas `vRP.Prepare`. A coluna *Chamada?* indica se o nome aparece em algum `vRP.Query("...")` literal no código legível.

| Nome | Tabelas | Tipo | Arquivo | Chamada? |
|---|---|---|---|---|
| `characters/Person` | `characters` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/getSerial` | `characters` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/setSerial` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `characters/getPhone` | `characters` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/updatePhone` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/removeCharacter` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/addFines` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/setPrison` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/removeFines` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/addBank` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/remBank` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/UserLicense` | `characters` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/Characters` | `characters` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/removePrison` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/updateName` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/lastCharacters` | `characters` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/countPersons` | `characters` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `characters/newCharacter` | `characters` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/Account` | `accounts` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/newAccount` | `accounts` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/AddGems` | `accounts` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/Rolepass` | `accounts` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/setPremium` | `accounts` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/setSpotify` | `accounts` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/RemoveGems` | `accounts` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/infosUpdatechars` | `accounts` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/updatePremium` | `accounts` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/updateSpotify` | `accounts` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/updateMedicPlan` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `accounts/SetMedicPlan` | `characters` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `playerdata/GetData` | `playerdata` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `playerdata/SetData` | `playerdata` | REPLACE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `entitydata/GetData` | `entitydata` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `entitydata/RemoveData` | `entitydata` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `entitydata/SetData` | `entitydata` | REPLACE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/plateVehicles` | `vehicles` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/UserVehicles` | `vehicles` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/removeVehicles` | `vehicles` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/selectVehicles` | `vehicles` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/paymentArrest` | `vehicles` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/moveVehicles` | `vehicles` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/plateVehiclesUpdate` | `vehicles` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/rentalVehiclesDays` | `vehicles` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/arrestVehicles` | `vehicles` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/updateVehiclesTax` | `vehicles` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/rentalVehiclesUpdate` | `vehicles` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/addVehicles` | `vehicles` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/rentalVehicles` | `vehicles` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `vehicles/updateVehicles` | `vehicles` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `banneds/GetBanned` | `banneds` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `banneds/RemoveBanned` | `banneds` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `banneds/InsertBanned` | `banneds` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `chests/GetChests` | `chests` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `chests/UpdateChests` | `chests` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `races/Result` | `races` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `races/Ranking` | `races` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `races/TopFive` | `races` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `races/Records` | `races` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `races/Insert` | `races` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `fidentity/Result` | `fidentity` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `fidentity/GetIdentity` | `fidentity` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `fidentity/NewIdentity` | `fidentity` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `summerz/Playerdata` | `playerdata` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `summerz/Entitydata` | `entitydata` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `warehouse/Informations` | `warehouse` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `warehouse/Upgrade` | `warehouse` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `warehouse/Password` | `warehouse` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `warehouse/Acess` | `warehouse` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `warehouse/Tax` | `warehouse` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `warehouse/Buy` | `warehouse` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/All` | `propertys` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/Sell` | `propertys` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/Exist` | `propertys` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/Serial` | `propertys` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/Garages` | `propertys` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/AllUser` | `propertys` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/Garage` | `propertys` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/Keys` | `propertys` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `propertys/Credentials` | `propertys` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/Vault` | `propertys` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `propertys/Fridge` | `propertys` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `propertys/Check` | `propertys` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `propertys/Tax` | `propertys` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `propertys/Buy` | `propertys` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `chests/DowngradeChests` | `chests` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `chests/UpgradeChests2` | `chests` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `painel/GetInformations` | `organizations` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `painel/UpdateBuff` | `organizations` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `painel/DowngradeBank` | `organizations` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `painel/UpgradeBank` | `organizations` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `painel/GetTransactions` | `org_transactions` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `painel/InsertTransaction` | `org_transactions` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `painel/UpdateBuff` | `organizations` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `painel/SetPremium` | `organizations` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `painel/SetSpotify` | `organizations` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `fines/List` | `fines` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `fines/Remove` | `fines` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `fines/Check` | `fines` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `fines/Add` | `fines` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `taxs/List` | `taxs` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `taxs/Remove` | `taxs` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `taxs/Check` | `taxs` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `taxs/Add` | `taxs` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `transactions/List` | `transactions` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `transactions/Add` | `transactions` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `dependents/List` | `dependents` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `dependents/Remove` | `dependents` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `dependents/Check` | `dependents` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `dependents/Add` | `dependents` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `invoices/Remove` | `invoices` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `invoices/Check` | `invoices` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `invoices/List` | `invoices` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `invoices/Add` | `invoices` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Não encontrada |
| `investments/Remove` | `investments` | DELETE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `investments/Check` | `investments` | SELECT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `investments/Add` | `investments` | INSERT | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `investments/Invest` | `investments` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `investments/Actives` | `investments` | UPDATE | [`vrp/modules/prepare.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/prepare.lua) | Sim |
| `painel/List` | `painel` | SELECT | [`[complexo]/painel/server-side/core.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/%5Bcomplexo%5D/painel/server-side/core.lua) | Sim |
| `painel/Add` | `painel` | INSERT | [`[complexo]/painel/server-side/core.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/%5Bcomplexo%5D/painel/server-side/core.lua) | Sim |
| `prison/cleanRecords` | `prison` | DELETE | [`[complexo]/police/server-side/core.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/%5Bcomplexo%5D/police/server-side/core.lua) | Sim |
| `prison/getRecords` | `prison` | SELECT | [`[complexo]/police/server-side/core.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/%5Bcomplexo%5D/police/server-side/core.lua) | Sim |
| `prison/insertPrison` | `prison` | INSERT | [`[complexo]/police/server-side/core.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/%5Bcomplexo%5D/police/server-side/core.lua) | Sim |
| `vehicles/temporaryVehicles` | `vehicles` | INSERT | [`[complexo]/initial/server-side/core.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/%5Bcomplexo%5D/initial/server-side/core.lua) | Sim |

## Divergências entre queries e schema

Queries que referenciam tabelas ou colunas que **nenhum** dos dois SQLs do banco principal cria. Elas falham em um banco criado só com os scripts do repositório, a menos que a estrutura tenha sido criada à parte.

| Query | Problema |
|---|---|
| `characters/getSerial` | `characters`: coluna(s) `serial` não existe(m) em nenhum SQL |
| `characters/setSerial` | `characters`: coluna(s) `serial` não existe(m) em nenhum SQL |
| `accounts/setSpotify` | `accounts`: coluna(s) `spotify` não existe(m) em nenhum SQL |
| `accounts/updateSpotify` | `accounts`: coluna(s) `spotify` não existe(m) em nenhum SQL |
| `accounts/updateMedicPlan` | `characters`: coluna(s) `medicplan` não existe(m) em nenhum SQL |
| `accounts/SetMedicPlan` | `characters`: coluna(s) `medicplan` não existe(m) em nenhum SQL |
| `painel/SetSpotify` | `organizations`: coluna(s) `spotify` não existe(m) em nenhum SQL |
| `prison/cleanRecords` | tabela `prison` não existe em nenhum SQL |
| `prison/getRecords` | tabela `prison` não existe em nenhum SQL |
| `prison/insertPrison` | tabela `prison` não existe em nenhum SQL |

Há também divergências que dependem de qual SQL foi importado (por exemplo `organizations` só existe em `db.sql` e `vehicles.temporary` só em `complexo.sql`). Ver [Schema](Schema-do-banco).

O campo `priority`, lido por `modules/queue.lua` em `infoAccount["priority"]`, também não existe em `accounts`. Ver [Limitações](Limitações-conhecidas#fila-e-campo-priority).
