# Economia, comércio e veículos

Recursos que movimentam dinheiro, itens persistentes, imóveis e veículos.

Cada item abaixo vem do manifest e de uma varredura do código legível (Lua e JS de servidor/cliente, sem bundles web). "Eventos de rede registrados" lista `RegisterNetEvent`/`RegisterServerEvent`; handlers locais (`AddEventHandler`) estão em [Eventos e exports](Comandos-eventos-e-exports). Arquivos Luraph não foram analisados.

## Índice

- [`bank`](#bank) — Banco: saldo, depósito, saque, transferência, investimentos, faturas, multas, impostos, dependentes e histórico.
- [`chest`](#chest) — Baús por permissão/organização (abrir, guardar, retirar, melhorar), persistidos na tabela `chests` e no `entitydata`.
- [`crafting`](#crafting) — Bancadas de fabricação com NUI (fabricar, destruir, mover slots) e checagem de permissão.
- [`dealership`](#dealership) — Concessionária com NUI em `web/`.
- [`engine`](#engine) — Combustível: consumo, postos, abastecimento pago (`RechargeFuel`, `vehicleFuel`).
- [`garages`](#garages) — Garagens: listar, retirar, guardar, vender, transferir, pagar imposto, apreender; ligação direta (hotwire); chaves e trancas; comandos `car` e `dv`.
- [`impound`](#impound) — Placas e apreensão: comando `placa`, consulta de placa e apreensão de veículo (`police:impound`).
- [`lscustoms`](#lscustoms) — Oficina de personalização de veículos com NUI e checagem de permissão.
- [`propertys`](#propertys) — Propriedades: comprar, vender, trancar, credenciais, guarda-roupa, baú/geladeira e invasão (roubo de residência).
- [`shops`](#shops) — Lojas com NUI (comprar/vender por slot) e verificação de permissão por loja.
- [`vehcontrol`](#vehcontrol) — Sirenes e buzinas de veículos de emergência sincronizadas por state bag.
- [`vehmenu`](#vehmenu) — Menu de controle do veículo via NUI (comando `vehControl`).
- [`warehouse`](#warehouse) — Armazéns com senha (comprar, acessar, guardar, retirar), persistidos na tabela `warehouse`.

## Recursos

### `bank`

**Função observada:** Banco: saldo, depósito, saque, transferência, investimentos, faturas, multas, impostos, dependentes e histórico. Exporta `AddTaxs`, `AddTransactions`, `Invoices`, `Taxs` e `Transactions`.

> **Observação:** O `exports.lua` lista exports (`AddFines`, `Fines`, `Dependents`) que não aparecem como `exports(...)` no código legível do recurso.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/bank`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/bank) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, versão `1.5.0`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `Bank` |
| Exports definidos | `AddTaxs`, `AddTransactions`, `Invoices`, `Taxs`, `Transactions` |
| Callbacks NUI | `AddDependents`, `Close`, `Deposit`, `FineList`, `FinePayment`, `FinePaymentAll`, `Home`, `Invest`, `InvestRescue`, `Investments`, `InvoiceList`, `InvoicePayment`, `MakeInvoice`, `RemoveDependents`, `TaxPayment`, `Taxes`, `TransactionHistory`, `Transfer`, `Withdraw` |
| Interface Tunnel exposta | `bank (server)`: `Deposit`, `Home`, `Invest`, `InvestRescue`, `Investments`, `InvoiceList`, `InvoicePayment`, `MakeInvoice`, `TaxList`, `TaxPayment`, `TransactionHistory`, `Transfer`, `Verify`, `Withdraw` |
| Interfaces consumidas | `bank`, `vRP` |
| Exports consumidos | `hud` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Bundle web minificado | `web-side/js/chunk-vendors.f83b9754.js` |
| Arquivos (sem node_modules/stream) | 50 |

### `chest`

**Função observada:** Baús por permissão/organização (abrir, guardar, retirar, melhorar), persistidos na tabela `chests` e no `entitydata`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/chest`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/chest) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `chest:Close`, `chest:Update`, `chest:Upgrade` |
| Exports definidos | — |
| Callbacks NUI | `Chest`, `Close`, `Store`, `Take`, `Update` |
| Interface Tunnel exposta | `chest (server)`: `Chest`, `Permissions`, `Store`, `Take`, `Update` |
| Interfaces consumidas | `chest`, `keyboard`, `vRP` |
| Exports consumidos | `helicrash`, `hud`, `target` |
| Grupos verificados | `Police` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `crafting`

**Função observada:** Bancadas de fabricação com NUI (fabricar, destruir, mover slots) e checagem de permissão.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/crafting`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/crafting) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `crafting:Update`, `crafting:openSource`, `crafting:populateSlot`, `crafting:updateSlot` |
| Exports definidos | — |
| Callbacks NUI | `functionCraft`, `functionDestroy`, `invClose`, `populateSlot`, `requestCrafting`, `updateSlot` |
| Interface Tunnel exposta | `crafting (server)`: `functionCrafting`, `functionDestroy`, `requestCrafting`, `requestPerm` |
| Interfaces consumidas | `crafting`, `keyboard`, `vRP` |
| Exports consumidos | `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `dealership`

**Função observada:** Concessionária com NUI em `web/`.

> **Observação:** Todo o código Lua com lógica (`server-side/core.lua` e as classes client) é ofuscado (Luraph). Só a configuração `shared/config.lua` é legível.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/dealership`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/dealership) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Vehicle.lua`, `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*`, `client-side/classes/*` |
| Scripts server | `@vrp/config/Vehicle.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | `@vrp/lib/Utils.lua`, `@vrp/config/Vehicle.lua`, `shared/*` |
| NUI | `web/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `dealership:openSystem` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | `shared/config.lua` |
| Código ofuscado (runtime) | `server-side/core.lua`, `client-side/classes/camera_manager.lua`, `client-side/classes/functions.lua`, `client-side/classes/vehicle_manager.lua`, `client-side/classes/nui_manager.lua` |
| Arquivos (sem node_modules/stream) | 18 |

### `engine`

**Função observada:** Combustível: consumo, postos, abastecimento pago (`RechargeFuel`, `vehicleFuel`).

> **Observação:** O JS da NUI é minificado.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/engine`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/engine) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `engine:syncFuel`, `engine:tryFuel`, `engine:vehTuning` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `engine (server)`: `RechargeFuel`, `vehicleFuel` |
| Interfaces consumidas | `engine`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Bundle web minificado | `web-side/js/index.js` |
| Arquivos (sem node_modules/stream) | 8 |

### `garages`

**Função observada:** Garagens: listar, retirar, guardar, vender, transferir, pagar imposto, apreender; ligação direta (hotwire); chaves e trancas; comandos `car` e `dv`. Exporta `Signal`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/garages`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/garages) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Global.lua`, `@vrp/config/Native.lua`, `@vrp/config/Vehicle.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Global.lua`, `@vrp/config/Vehicle.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | `shared-side/*` |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `car`, `dv` |
| Eventos de rede registrados | `garages:Close`, `garages:Delete`, `garages:Impound`, `garages:Key`, `garages:Lock`, `garages:Propertys`, `garages:deleteVehicle`, `playVehicleAlarm` |
| Exports definidos | `Signal` |
| Callbacks NUI | `close`, `deleteVehicles`, `getCityName`, `payVehicleTax`, `sellVehicle`, `spawnVehicles`, `takeVehicle`, `transferVehicle` |
| Interface Tunnel exposta | `garages (server)`: `Delete`, `Impound`, `Sell`, `ServerVehicle`, `Spawn`, `Tax`, `Vehicles`; `garages (client)`: `CreateVehicle`, `SearchBlip`, `SpawnPosition`, `StartHotwired`, `StopHotwired`, `UpdateHotwired` |
| Interfaces consumidas | `garages`, `keyboard`, `vRP` |
| Exports consumidos | `dynamic`, `propertys` |
| Grupos verificados | `Admin`, `Bennys`, `Bombeiro`, `Customs`, `Paramedico` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 10 |

### `impound`

**Função observada:** Placas e apreensão: comando `placa`, consulta de placa e apreensão de veículo (`police:impound`).

> **Observação:** Exige o grupo `Police`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/impound`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/impound) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | — |
| Scripts server | `@vrp/config/Vehicle.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | `placa` |
| Eventos de rede registrados | `impound:Check`, `police:Arrest`, `police:Impound`, `police:Plate` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `vRP` |
| Exports consumidos | — |
| Grupos verificados | `Police` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 2 |

### `lscustoms`

**Função observada:** Oficina de personalização de veículos com NUI e checagem de permissão.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/lscustoms`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/lscustoms) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `config.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `config.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `lscustoms:attemptPurchase`, `lscustoms:inVehicle`, `lscustoms:purchaseFailed`, `lscustoms:purchaseSuccessful`, `lscustoms:updateVehicle` |
| Exports definidos | — |
| Callbacks NUI | `selectedItem`, `updateItem2` |
| Interface Tunnel exposta | `lscustoms (server)`: `checkPermission` |
| Interfaces consumidas | `lscustoms`, `vRP` |
| Exports consumidos | `hud` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | `config.lua` |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 11 |

### `propertys`

**Função observada:** Propriedades: comprar, vender, trancar, credenciais, guarda-roupa, baú/geladeira e invasão (roubo de residência). Exporta `Coords`, `enterHomes`, `homesTheft` e `resetTheft`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/propertys`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/propertys) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `propertys:Blips`, `propertys:Buy`, `propertys:Clothes`, `propertys:ClothesReset`, `propertys:Credentials`, `propertys:Enter`, `propertys:Lock`, `propertys:Markers`, `propertys:Sell`, `propertys:Table`, `propertys:Toggle`, `propertys:Update`, `propertys:UpdateCalled`, `propertys:Weight`, `propertys:invadePolice`, `propertys:invadeSystem` |
| Exports definidos | `Coords`, `enterHomes`, `homesTheft`, `resetTheft` |
| Callbacks NUI | `Close`, `Request`, `Store`, `Take`, `Update` |
| Interface Tunnel exposta | `propertys (server)`: `Clothes`, `OpenChest`, `Propertys`, `Store`, `Take`, `Update` |
| Interfaces consumidas | `keyboard`, `propertys`, `skinshop`, `vRP` |
| Exports consumidos | `dynamic` |
| Grupos verificados | `Police` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 11 |

### `shops`

**Função observada:** Lojas com NUI (comprar/vender por slot) e verificação de permissão por loja.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/shops`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/shops) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `shops:populateSlot`, `shops:updateSlot` |
| Exports definidos | — |
| Callbacks NUI | `close`, `functionShops`, `populateSlot`, `requestShop`, `updateSlot` |
| Interface Tunnel exposta | `shops (server)`: `Verify`, `functionShops`, `getShopType`, `requestPerm`, `requestShop`; `shops (client)`: `updateShops` |
| Interfaces consumidas | `shops`, `vRP` |
| Exports consumidos | `hud`, `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `vehcontrol`

**Função observada:** Sirenes e buzinas de veículos de emergência sincronizadas por state bag.

> **Observação:** Apenas client-side.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/vehcontrol`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/vehcontrol) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | — |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 2 |

### `vehmenu`

**Função observada:** Menu de controle do veículo via NUI (comando `vehControl`).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/vehmenu`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/vehmenu) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `vehControl` |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | `closeSystem`, `menuActive` |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 15 |

### `warehouse`

**Função observada:** Armazéns com senha (comprar, acessar, guardar, retirar), persistidos na tabela `warehouse`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/warehouse`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/warehouse) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `warehouse:Password`, `warehouse:Update`, `warehouse:Upgrade`, `warehouse:Weight` |
| Exports definidos | — |
| Callbacks NUI | `invClose`, `requestWarehouse`, `storeItem`, `takeItem`, `updateWarehouse` |
| Interface Tunnel exposta | `warehouse (server)`: `Warehouse`, `openWarehouse`, `storeItem`, `takeItem`, `updateWarehouse` |
| Interfaces consumidas | `keyboard`, `vRP`, `warehouse` |
| Exports consumidos | `hud`, `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

Voltar ao [índice de recursos](Recursos).
