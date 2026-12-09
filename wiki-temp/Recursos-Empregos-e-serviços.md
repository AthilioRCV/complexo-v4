# Empregos, serviços e emergência

Empregos civis, serviços de emergência e ferramentas de comunicação usadas por eles.

Cada item abaixo vem do manifest e de uma varredura do código legível (Lua e JS de servidor/cliente, sem bundles web). "Eventos de rede registrados" lista `RegisterNetEvent`/`RegisterServerEvent`; handlers locais (`AddEventHandler`) estão em [Eventos e exports](Comandos-eventos-e-exports). Arquivos Luraph não foram analisados.

## Índice

- [`blipsystem`](#blipsystem) — Blips de membros em serviço para grupos com `GroupBlips` (Police, Comanf, Paramedic).
- [`bus`](#bus) — Emprego de motorista de ônibus com rota e pagamento.
- [`cemitery`](#cemitery) — Atividade de cemitério com corpos (iniciar/finalizar corpo) e NPCs.
- [`cleaner`](#cleaner) — Emprego de serviços em casas (varrer, soprar folhas, soldar etc.
- [`deliver`](#deliver) — Emprego de entregas com marcadores e pontos de entrega.
- [`evidence`](#evidence) — Evidências: soltar, coletar e listar evidências por zona de grade.
- [`farmer`](#farmer) — Coleta de recursos (frutas, mineração, lenhador) e transporte.
- [`inspect`](#inspect) — Revista de jogador (`police:runInspect`) com NUI de inventário do revistado.
- [`markers`](#markers) — Marcadores de jogadores no mapa (adicionar/remover/listar).
- [`paramedic`](#paramedic) — Paramédico: tratamento, maca, reanimação, bandagem, diagnóstico, sangramento e extração de sangue.
- [`police`](#police) — Polícia: NUI de busca de cidadão, multa e prisão; redução de pena; fuga; roupas de prisão.
- [`radio`](#radio) — Rádio comunicador com NUI e frequências (inclui frequências reservadas).
- [`routes`](#routes) — Rotas de coleta e entrega com permissão por rota.
- [`service`](#service) — Entrada e saída de serviço e gestão de membros por NUI (adicionar, remover, hierarquia).
- [`taxi`](#taxi) — Emprego de taxista com passageiros NPC e pagamento por corrida.
- [`tencode`](#tencode) — Envio de códigos de rádio policiais (10-codes) por NUI (comando `enterTencodes`).
- [`towdriver`](#towdriver) — Emprego de guincho: alternar serviço, chamados e reboque sincronizado.
- [`trucker`](#trucker) — Emprego de caminhoneiro (cargas de veículos, diesel, combustível e madeira).

## Recursos

### `blipsystem`

**Função observada:** Blips de membros em serviço para grupos com `GroupBlips` (Police, Comanf, Paramedic).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/blipsystem`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/blipsystem) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `blipsystem:Clear`, `blipsystem:Enter`, `blipsystem:Exit`, `blipsystem:Full` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `blipsystem (server)`: `playerList` |
| Interfaces consumidas | `blipsystem` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `bus`

**Função observada:** Emprego de motorista de ônibus com rota e pagamento.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/bus`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/bus) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `bus:Init` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `bus (server)`: `Payment` |
| Interfaces consumidas | `bus`, `vRP` |
| Exports consumidos | `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `cemitery`

**Função observada:** Atividade de cemitério com corpos (iniciar/finalizar corpo) e NPCs.

> **Observação:** Dispara `inventory:MakeProducts`, que não tem handler legível.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/cemitery`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/cemitery) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `cemitery:finishBody`, `cemitery:initBody` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `cemitery`, `vRP` |
| Exports consumidos | `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 2 |

### `cleaner`

**Função observada:** Emprego de serviços em casas (varrer, soprar folhas, soldar etc.) configurado em `config.lua`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/cleaner`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/cleaner) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `cerulean`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/utils.lua`, `client.lua` |
| Scripts server | `@vrp/lib/utils.lua`, `server.lua` |
| Scripts shared | `config.lua` |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | `config.lua` |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 4 |

### `deliver`

**Função observada:** Emprego de entregas com marcadores e pontos de entrega.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/deliver`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/deliver) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | — |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `deliver:Starting` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `deliver (client)`: `Deliver`, `Update` |
| Interfaces consumidas | — |
| Exports consumidos | `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 2 |

### `evidence`

**Função observada:** Evidências: soltar, coletar e listar evidências por zona de grade.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/evidence`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/evidence) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `evidence:dropEvidence`, `evidence:pickupEvidence`, `evidence:removeEvidence` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `evidence (server)`: `GetEvidences`; `evidence (client)`: `GetPostions` |
| Interfaces consumidas | `evidence`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `farmer`

**Função observada:** Coleta de recursos (frutas, mineração, lenhador) e transporte.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/farmer`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/farmer) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | `shared-side/*` |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `farmer:Fruitman`, `farmer:Lumberman`, `farmer:Minerman`, `farmer:Remover`, `farmer:Table`, `farmer:Transporter` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | — |
| Interfaces consumidas | `vRP` |
| Exports consumidos | `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 4 |

### `inspect`

**Função observada:** Revista de jogador (`police:runInspect`) com NUI de inventário do revistado.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/inspect`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/inspect) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `inspect:Open`, `police:runInspect` |
| Exports definidos | — |
| Callbacks NUI | `invClose`, `requestChest`, `storeItem`, `takeItem`, `updateChest` |
| Interface Tunnel exposta | `inspect (server)`: `openChest`, `resetInspect`, `storeItem`, `takeItem`, `updateChest` |
| Interfaces consumidas | `inspect`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `markers`

**Função observada:** Marcadores de jogadores no mapa (adicionar/remover/listar).

> **Observação:** Quem consome esse recurso requer validação.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/markers`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/markers) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `markers:Add`, `markers:Clear`, `markers:Full`, `markers:Remove` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `markers (server)`: `Users` |
| Interfaces consumidas | `markers` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `paramedic`

**Função observada:** Paramédico: tratamento, maca, reanimação, bandagem, diagnóstico, sangramento e extração de sangue. Exporta `Arms` e `Legs`.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/paramedic`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/paramedic) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `paramedic:Bandage`, `paramedic:Bed`, `paramedic:Diagnostic`, `paramedic:Injuries`, `paramedic:Reposed`, `paramedic:Reset`, `paramedic:Revive`, `paramedic:Treatment`, `paramedic:bloodDeath`, `paramedic:extractBlood`, `paramedic:presetBurn`, `paramedic:presetPlaster` |
| Exports definidos | `Arms`, `Legs` |
| Callbacks NUI | — |
| Interface Tunnel exposta | `paramedic (client)`: `Bandage`, `Bleeding`, `Diagnostic` |
| Interfaces consumidas | `keyboard`, `paramedic`, `skinshop`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | `Emergency`, `Paramedic`, `Police` |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `police`

**Função observada:** Polícia: NUI de busca de cidadão, multa e prisão; redução de pena; fuga; roupas de prisão. Comando `cleanrec`. Exporta `checkPrison`.

> **Observação:** As queries `prison/*` usam a tabela `prison`, que não existe em nenhum SQL do repositório.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/police`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/police) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@PolyZone/client.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `PolyZone`, `vrp` |
| Comandos | `cleanrec` |
| Eventos de rede registrados | `police:Mdt`, `police:Update`, `police:prisonClothes` |
| Exports definidos | `checkPrison` |
| Callbacks NUI | `closeSystem`, `initFine`, `initPrison`, `searchUser` |
| Interface Tunnel exposta | `police (server)`: `initFine`, `initPrison`, `reducePrison`, `searchUser`; `police (client)`: `asyncServices`, `syncPrison` |
| Interfaces consumidas | `police`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | `setPolice` |
| Queries preparadas aqui | `prison/cleanRecords`, `prison/getRecords`, `prison/insertPrison` |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 7 |

### `radio`

**Função observada:** Rádio comunicador com NUI e frequências (inclui frequências reservadas).

> **Observação:** Dispara `hud:Radio`, cujo handler não está no código legível.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/radio`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/radio) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `radio:RadioClean`, `radio:RadioNui` |
| Exports definidos | — |
| Callbacks NUI | `RadioActive`, `RadioClose`, `RadioInative` |
| Interface Tunnel exposta | `radio (server)`: `CheckRadio`, `Frequency` |
| Interfaces consumidas | `radio`, `vRP` |
| Exports consumidos | `pma-voice` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 8 |

### `routes`

**Função observada:** Rotas de coleta e entrega com permissão por rota.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/routes`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/routes) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `routes (server)`: `Collect`, `Delivery`, `Permission`; `routes (client)`: `Update` |
| Interfaces consumidas | `routes`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `service`

**Função observada:** Entrada e saída de serviço e gestão de membros por NUI (adicionar, remover, hierarquia).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/service`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/service) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `service:Add`, `service:Hierarchy`, `service:Label`, `service:Open`, `service:Remove`, `service:Toggle`, `service:Update` |
| Exports definidos | — |
| Callbacks NUI | `Add`, `Remove`, `Request`, `closeSystem` |
| Interface Tunnel exposta | `service (server)`: `Request` |
| Interfaces consumidas | `service`, `vRP` |
| Exports consumidos | `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `taxi`

**Função observada:** Emprego de taxista com passageiros NPC e pagamento por corrida.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/taxi`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/taxi) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `taxi (server)`: `paymentService` |
| Interfaces consumidas | `taxi`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `tencode`

**Função observada:** Envio de códigos de rádio policiais (10-codes) por NUI (comando `enterTencodes`).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/tencode`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/tencode) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/config/Vehicle.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | `web-side/index.html` |
| Depende de (manifest) | `vrp` |
| Comandos | `enterTencodes` |
| Eventos de rede registrados | — |
| Exports definidos | — |
| Callbacks NUI | `closeSystem`, `sendCode` |
| Interface Tunnel exposta | `tencode (server)`: `sendCode` |
| Interfaces consumidas | `tencode`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 6 |

### `towdriver`

**Função observada:** Emprego de guincho: alternar serviço, chamados e reboque sincronizado.

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/towdriver`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/towdriver) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5`, `lua54` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/config/Item.lua`, `@vrp/config/Vehicle.lua`, `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `towdriver:ClientTow`, `towdriver:ServerTow`, `towdriver:Toggle`, `towdriver:Tow`, `towdriver:invokeTow` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `towdriver (server)`: `paymentMethod`, `toggleService` |
| Interfaces consumidas | `garages`, `towdriver`, `vRP` |
| Exports consumidos | `target` |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

### `trucker`

**Função observada:** Emprego de caminhoneiro (cargas de veículos, diesel, combustível e madeira).

| Item | Valor |
|---|---|
| Caminho | [`resources/[complexo]/trucker`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/trucker) |
| Manifest | `fxmanifest.lua` |
| Declarações | fx_version `bodacious`, game `gta5` |
| Scripts client | `@vrp/config/Native.lua`, `@vrp/lib/Utils.lua`, `client-side/*` |
| Scripts server | `@vrp/lib/Utils.lua`, `server-side/*` |
| Scripts shared | — |
| NUI | — |
| Depende de (manifest) | `vrp` |
| Comandos | — |
| Eventos de rede registrados | `trucker:initDiesel`, `trucker:initFuel`, `trucker:initVehicles`, `trucker:initWood` |
| Exports definidos | — |
| Callbacks NUI | — |
| Interface Tunnel exposta | `trucker (server)`: `Payment`, `checkExist` |
| Interfaces consumidas | `garages`, `trucker`, `vRP` |
| Exports consumidos | — |
| Grupos verificados | — |
| Queries preparadas aqui | — |
| Arquivos de configuração | — |
| Código ofuscado (runtime) | Nenhum detectado |
| Arquivos (sem node_modules/stream) | 3 |

Voltar ao [índice de recursos](Recursos).
