# Referência da API vRP

Funções definidas no código **legível** de `resources/vrp`. A assinatura foi copiada da linha `function ...` de cada arquivo. O `exports.lua` da raiz foi usado só como índice: as diferenças estão no fim da página.

## Como acessar

No servidor, outros recursos obtêm a interface com Proxy:

```lua
local Proxy = module("vrp", "lib/Proxy")
vRP = Proxy.getInterface("vRP")

local Passport = vRP.Passport(source)
```

No client, as funções `tvRP.*` ficam acessíveis pelo Tunnel `vRP` (ver [Arquitetura do vRP](Framework-vRP#proxy-e-tunnel)).

## Funções de servidor (`vRP.*`)

| Função | Arquivo | Linha | No `exports.lua`? |
|---|---|---|---|
| `vRP.Prepare(Name,Query)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 15 | Sim |
| `vRP.Query(Name,Params)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 21 | Sim |
| `vRP.Identities(source)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 27 | Sim |
| `vRP.Archive(Archive,Text)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 44 | Sim |
| `vRP.Banned(License)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 54 | Sim |
| `vRP.Account(License)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 68 | Sim |
| `vRP.UserData(Passport,Key)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 74 | Sim |
| `vRP.InsidePropertys(Passport,Coords)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 85 | Sim |
| `vRP.Inventory(Passport)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 94 | Sim |
| `vRP.SkinCharacter(Passport,Hash)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 107 | Sim |
| `vRP.Passport(source)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 116 | Sim |
| `vRP.Players()` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 125 | Sim |
| `vRP.Source(Passport)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 131 | Sim |
| `vRP.Datatable(Passport)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 137 | Sim |
| `vRP.Kick(source,Reason)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 146 | Sim |
| `vRP.CharacterChosen(source,Passport,Model)` | [`modules/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/base.lua) | 239 | Sim |
| `vRP.Blackout()` | [`modules/blackout.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/blackout.lua) | 4 | Não |
| `vRP.WeedReturn(Passport)` | [`modules/drugs.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/drugs.lua) | 8 | Sim |
| `vRP.WeedTimer(Passport,Time)` | [`modules/drugs.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/drugs.lua) | 21 | Sim |
| `vRP.ChemicalReturn(Passport)` | [`modules/drugs.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/drugs.lua) | 31 | Sim |
| `vRP.ChemicalTimer(Passport,Time)` | [`modules/drugs.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/drugs.lua) | 44 | Sim |
| `vRP.AlcoholReturn(Passport)` | [`modules/drugs.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/drugs.lua) | 54 | Sim |
| `vRP.AlcoholTimer(Passport,Time)` | [`modules/drugs.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/drugs.lua) | 67 | Sim |
| `vRP.Groups()` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 4 | Sim |
| `vRP.DataGroups(Permission)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 10 | Sim |
| `vRP.GetUserType(Passport,Type)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 16 | Sim |
| `vRP.GetUserHierarchy(Passport,Group)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 28 | Não |
| `vRP.Hierarchy(Permission)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 37 | Sim |
| `vRP.NumPermission(Permission)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 46 | Sim |
| `vRP.ServiceToggle(Source,Passport,Permission,Silenced)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 65 | Sim |
| `vRP.ServiceEnter(Source,Passport,Permission,Silenced)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 80 | Sim |
| `vRP.ServiceLeave(Source,Passport,Permission,Silenced)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 101 | Sim |
| `vRP.SetPermission(Passport,Permission,Level,Mode)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 125 | Sim |
| `vRP.RemovePermission(Passport,Permission)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 163 | Sim |
| `vRP.HasPermission(Passport,Permission,Level)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 179 | Sim |
| `vRP.HasGroup(Passport,Permission,Level)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 191 | Sim |
| `vRP.HasService(Passport,Permission)` | [`modules/groups.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/groups.lua) | 207 | Sim |
| `vRP.FalseIdentity(Passport)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 4 | Sim |
| `vRP.Identity(Passport)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 10 | Sim |
| `vRP.InitPrison(Passport,Amount)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 21 | Sim |
| `vRP.FullName(Passport)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 33 | Não |
| `vRP.UpdatePrison(Passport,Amount)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 40 | Sim |
| `vRP.UpgradeChars(source)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 59 | Sim |
| `vRP.UserGemstone(License)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 68 | Sim |
| `vRP.UpgradeGemstone(Passport,Amount)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 74 | Sim |
| `vRP.UpgradeNames(Passport,Name,Name2)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 87 | Sim |
| `vRP.UpgradePhone(Passport,Phone)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 98 | Sim |
| `vRP.PassportPlate(Plate)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 108 | Sim |
| `vRP.UserSerial(serialNumber)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 114 | Não |
| `vRP.UserPhone(Phone)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 120 | Sim |
| `vRP.GenerateString(Format)` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 126 | Sim |
| `vRP.GeneratePlate()` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 154 | Sim |
| `vRP.GeneratePhone()` | [`modules/identity.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/identity.lua) | 166 | Sim |
| `vRP.ConsultItem(Passport,Item,Amount)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 8 | Sim |
| `vRP.GetWeight(Passport)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 21 | Sim |
| `vRP.SetWeight(Passport,Amount)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 35 | Sim |
| `vRP.RemoveWeight(Passport,Amount)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 48 | Não |
| `vRP.SwapSlot(Passport,Slot,Target)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 61 | Sim |
| `vRP.InventoryWeight(Passport)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 88 | Sim |
| `vRP.CheckDamaged(Item)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 102 | Sim |
| `vRP.ChestWeight(items)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 111 | Assinatura diferente: `Data` |
| `vRP.InventoryItemAmount(Passport, Item)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 121 | Sim |
| `vRP.InventoryFull(Passport, Item)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 136 | Sim |
| `vRP.ItemAmount(Passport,Item)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 150 | Sim |
| `vRP.GiveItem(Passport,Item,Amount,Notify,Slot)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 164 | Sim |
| `vRP.GenerateItem(Passport,Item,Amount,Notify,Slot)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 206 | Sim |
| `vRP.MaxItens(Passport,Item,Amount)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 258 | Sim |
| `vRP.TakeItem(Passport,Item,Amount,Notify,Slot)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 273 | Sim |
| `vRP.RemoveItem(Passport,Item,Amount,Notify)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 320 | Sim |
| `vRP.GetSrvData(Key)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 347 | Assinatura diferente: `Key,Save` |
| `vRP.SetSrvData(Key,Data)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 362 | Assinatura diferente: `Key,Data,Save` |
| `vRP.RemSrvData(Key)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 368 | Assinatura diferente: `Key,Save` |
| `vRP.TakeChest(Passport,Data,Amount,Slot,Target)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 410 | Sim |
| `vRP.StoreChest(Passport,Data,Amount,Weight,Slot,Target)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 447 | Sim |
| `vRP.UpdateChest(Passport,Data,Slot,Target,Amount)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 493 | Sim |
| `vRP.DirectChest(Chest,Slot,Amount)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 525 | Sim |
| `vRP.SetMedicPlan(Passport)` | [`modules/medic.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/medic.lua) | 4 | Não |
| `vRP.UpgradeMedicPlan(Passport)` | [`modules/medic.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/medic.lua) | 16 | Não |
| `vRP.UserMedicPlan(Passport)` | [`modules/medic.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/medic.lua) | 28 | Não |
| `vRP.LicenseMedicPlan(steam)` | [`modules/medic.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/medic.lua) | 47 | Não |
| `vRP.GiveBank(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 4 | Sim |
| `vRP.RemoveBank(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 24 | Sim |
| `vRP.GetBank(source)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 47 | Sim |
| `vRP.GetFine(source)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 56 | Sim |
| `vRP.GiveFine(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 65 | Sim |
| `vRP.RemoveFine(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 78 | Sim |
| `vRP.PaymentGems(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 101 | Sim |
| `vRP.PaymentBank(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 114 | Assinatura diferente: `Passport,Amount,IgnoreLimit` |
| `vRP.PaymentMoney(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 126 | Não |
| `vRP.PaymentDirty(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 141 | Não |
| `vRP.PaymentFull(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 156 | Assinatura diferente: `Passport,Amount,IgnoreLimit` |
| `vRP.WithdrawCash(Passport,Amount)` | [`modules/money.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/money.lua) | 167 | Sim |
| `vRP.create(source,Passport,Message)` | [`modules/party.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/party.lua) | 10 | Não |
| `vRP.add(source,Passport,Message)` | [`modules/party.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/party.lua) | 20 | Não |
| `vRP.rem(source,Passport,Message)` | [`modules/party.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/party.lua) | 29 | Não |
| `vRP.leave(source,Passport)` | [`modules/party.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/party.lua) | 38 | Não |
| `vRP.party(Passport)` | [`modules/party.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/party.lua) | 46 | Não |
| `vRP.SetPremium(source)` | [`modules/premium.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/premium.lua) | 4 | Sim |
| `vRP.UpgradePremium(source)` | [`modules/premium.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/premium.lua) | 13 | Sim |
| `vRP.UserPremium(Passport)` | [`modules/premium.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/premium.lua) | 22 | Sim |
| `vRP.LicensePremium(License)` | [`modules/premium.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/premium.lua) | 41 | Sim |
| `vRP.UpdateRolepass(source,Day)` | [`modules/rolepass.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/rolepass.lua) | 4 | Sim |
| `vRP.CheckRolepass(source)` | [`modules/rolepass.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/rolepass.lua) | 14 | Sim |
| `vRP.SetSpotify(source)` | [`modules/spotify.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/spotify.lua) | 4 | Não |
| `vRP.UpgradeSpotify(source)` | [`modules/spotify.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/spotify.lua) | 13 | Não |
| `vRP.UserSpotify(Passport)` | [`modules/spotify.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/spotify.lua) | 22 | Não |
| `vRP.LicenseSpotify(License)` | [`modules/spotify.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/spotify.lua) | 41 | Não |
| `vRP.Request(source,Message,Accept,Reject)` | [`modules/vrp.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/vrp.lua) | 53 | Sim |
| `vRP.Revive(source,Health,Arena)` | [`modules/vrp.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/vrp.lua) | 59 | Sim |

## Funções de client (`tvRP.*`)

| Função | Arquivo | Linha |
|---|---|---|
| `tvRP.ClosestPeds(Radius)` | [`client/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/base.lua) | 21 |
| `tvRP.ClosestPed(Radius)` | [`client/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/base.lua) | 43 |
| `tvRP.Players()` | [`client/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/base.lua) | 86 |
| `tvRP.BlipAdmin()` | [`client/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/base.lua) | 92 |
| `tvRP.PlaySound(Dict,Name)` | [`client/base.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/base.lua) | 108 |
| `tvRP.createObjects(Dict,Anim,Prop,Flag,Hands,Height,Pos1,Pos2,Pos3,Pos4,Pos5)` | [`client/gui.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/gui.lua) | 168 |
| `tvRP.removeObjects(Mode)` | [`client/gui.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/gui.lua) | 208 |
| `tvRP.noClip()` | [`client/noclip.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/noclip.lua) | 8 |
| `tvRP.objectCoords(Model)` | [`client/objects.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/objects.lua) | 217 |
| `tvRP.playAnim(Upper,Sequency,Loop)` | [`client/playanim.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/playanim.lua) | 11 |
| `tvRP.stopAnim(Upper)` | [`client/playanim.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/playanim.lua) | 81 |
| `tvRP.AnimActive()` | [`client/playanim.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/playanim.lua) | 94 |
| `tvRP.ModelExist(Hash)` | [`client/player.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/player.lua) | 4 |
| `tvRP.SetHealth(Health)` | [`client/player.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/player.lua) | 10 |
| `tvRP.UpgradeHealth(Number)` | [`client/player.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/player.lua) | 17 |
| `tvRP.DowngradeHealth(Number)` | [`client/player.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/player.lua) | 27 |
| `tvRP.PlayingAnim(Dict,Name)` | [`client/player.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/player.lua) | 36 |
| `tvRP.Skin(Hash)` | [`client/player.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/player.lua) | 42 |
| `tvRP.ClosestVehicle(Radius)` | [`client/vehicles.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/vehicles.lua) | 4 |
| `tvRP.InsideVehicle()` | [`client/vehicles.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/vehicles.lua) | 26 |
| `tvRP.VehicleList(Radius)` | [`client/vehicles.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/vehicles.lua) | 33 |
| `tvRP.VehicleName()` | [`client/vehicles.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/vehicles.lua) | 54 |
| `tvRP.VehicleHash()` | [`client/vehicles.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/vehicles.lua) | 65 |
| `tvRP.VehicleModel(Vehicle)` | [`client/vehicles.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/vehicles.lua) | 77 |
| `tvRP.LastVehicle(Name)` | [`client/vehicles.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/client/vehicles.lua) | 83 |
| `tvRP.invUpdate(Slot,Target,Amount)` | [`modules/inventory.lua`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/modules/inventory.lua) | 540 |

## Listadas no `exports.lua` mas não encontradas no código legível

Estas funções aparecem no `exports.lua`, mas nenhuma linha `function vRP.<nome>` ou `function tvRP.<nome>` foi encontrada nos arquivos legíveis. O candidato mais provável é `modules/player.lua`, que está ofuscado (Luraph) e é carregado pelo manifest do vRP. **Não confirmado**: use-as só depois de testar no servidor.

| Lado | Funções |
|---|---|
| Servidor (`vRP.*`) | `ApplyTemporary(Passport,source)`, `ClearInventory(Passport)`, `DowngradeCardlimit(Passport,Amount)`, `DowngradeHunger(Passport,Amount)`, `DowngradeSpending(Passport,Amount)`, `DowngradeStress(Passport,Amount)`, `DowngradeThirst(Passport,Amount)`, `GetEntityCoords(source)`, `GetExperience(Passport,Work)`, `GetHealth(source)`, `ModelPlayer(source)`, `PutExperience(Passport,Work,Number)`, `SaveTemporary(Passport,source,Route)`, `SetArmour(source,Amount)`, `Teleport(source,x,y,z)`, `UpgradeCardlimit(Passport,Amount)`, `UpgradeHunger(Passport,Amount)`, `UpgradeSpending(Passport,Amount)`, `UpgradeStress(Passport,Amount)`, `UpgradeThirst(Passport,Amount)` |
| Client (`tvRP.*`) | `CreateObject(Model,x,y,z,Weapon)`, `CreatePed(Model,x,y,z,heading,typ)`, `Foods()` |

Algumas delas são chamadas por outros recursos (exemplo: `vRP.GetHealth` no comando `limbo` do `admin`). Por isso o `player.lua` não pode ser removido.

## Definidas no código e ausentes do `exports.lua`

`vRP.Blackout`, `vRP.FullName`, `vRP.GetUserHierarchy`, `vRP.LicenseMedicPlan`, `vRP.LicenseSpotify`, `vRP.PaymentDirty`, `vRP.PaymentMoney`, `vRP.RemoveWeight`, `vRP.SetMedicPlan`, `vRP.SetSpotify`, `vRP.UpgradeMedicPlan`, `vRP.UpgradeSpotify`, `vRP.UserMedicPlan`, `vRP.UserSerial`, `vRP.UserSpotify`, `vRP.add`, `vRP.create`, `vRP.leave`, `vRP.party`, `vRP.rem`

As funções `vRP.create`, `vRP.add`, `vRP.rem`, `vRP.leave` e `vRP.party` (de `modules/party.lua`) têm nomes genéricos. Evite criar funções com esses nomes em outros recursos.
