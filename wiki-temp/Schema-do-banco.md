# Schema do banco de dados

Esta página compara três scripts SQL do repositório. **Nenhum foi executado.** As colunas foram copiadas das instruções `CREATE TABLE`.

| Script | Banco | Tabelas | Dados iniciais (INSERT) | Destrutivo? |
|---|---|---|---|---|
| [`database/complexo.sql`](https://github.com/AthilioRCV/complexo-v4/blob/main/database/complexo.sql) | banco da conexão do `server.cfg` (sem `CREATE DATABASE`/`USE`) | 18 | `chests`, `entitydata` | **Sim**: `DROP TABLE IF EXISTS` em todas |
| [`resources/vrp/lib/db.sql`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/vrp/lib/db.sql) | idem | 19 | `chests`, `entitydata`, `organizations` | **Sim**: `DROP TABLE IF EXISTS` |
| [`resources/[complexo]/STORMFYAPI/database.sql`](https://github.com/AthilioRCV/complexo-v4/blob/main/resources/%5Bcomplexo%5D/STORMFYAPI/database.sql) | `stormfy` (cria o banco) | 2 | — | Não (só `CREATE ... IF NOT EXISTS`) |

## Diferenças entre `complexo.sql` e `lib/db.sql`

- Só em `complexo.sql`: `painel`
- Só em `db.sql`: `org_transactions`, `organizations`
- `accounts`: só em `complexo.sql` —; só em `db.sql` `initial`
- `characters`: só em `complexo.sql` `created`; só em `db.sql` —
- `vehicles`: só em `complexo.sql` `temporary`; só em `db.sql` —
- Seed do baú: `complexo.sql` usa os nomes `Police`/`Paramedic`; `db.sql` usa `Policia`/`Paramedico`.
- `db.sql` declara `organizations` e `org_transactions` duas vezes (o segundo bloco faz `DROP` e recria).

Nenhum dos dois cobre todas as queries do código. Ver [Queries preparadas](Queries-preparadas#divergências-entre-queries-e-schema).

## Tabelas do banco principal

### `accounts`

Definida em: ambos. Queries que a usam: `accounts/Account`, `accounts/AddGems`, `accounts/RemoveGems`, `accounts/Rolepass`, `accounts/infosUpdatechars`, `accounts/newAccount`, `accounts/setPremium`, `accounts/setSpotify`, `accounts/updatePremium`, `accounts/updateSpotify`.

| Coluna | Definição |
|---|---|
| `id` | `bigint(20) NOT NULL AUTO_INCREMENT` |
| `whitelist` | `tinyint(1) NOT NULL DEFAULT 0` |
| `chars` | `int(10) NOT NULL DEFAULT 1` |
| `gems` | `int(20) NOT NULL DEFAULT 0` |
| `rolepass` | `int(20) NOT NULL DEFAULT 0` |
| `premium` | `int(20) NOT NULL DEFAULT 0` |
| `discord` | `varchar(50) NOT NULL DEFAULT '0'` |
| `license` | `varchar(50) NOT NULL DEFAULT '0'` |
| `initial` | `tinyint(1) NOT NULL DEFAULT 0` *(só em db.sql)* |

Chaves: `PRIMARY KEY (`id`) USING BTREE`; `UNIQUE KEY `license` (`license`)`; `KEY `id` (`id`)`

### `banneds`

Definida em: ambos. Queries que a usam: `banneds/GetBanned`, `banneds/InsertBanned`, `banneds/RemoveBanned`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `license` | `varchar(50) NOT NULL` |
| `time` | `int(20) NOT NULL DEFAULT 0` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `id` (`id`)`

### `characters`

Definida em: ambos. Queries que a usam: `accounts/SetMedicPlan`, `accounts/updateMedicPlan`, `characters/Characters`, `characters/Person`, `characters/UserLicense`, `characters/addBank`, `characters/addFines`, `characters/countPersons`, `characters/getPhone`, `characters/getSerial`, `characters/lastCharacters`, `characters/newCharacter`, `characters/remBank`, `characters/removeCharacter`, `characters/removeFines`, `characters/removePrison`, `characters/setPrison`, `characters/setSerial`, `characters/updateName`, `characters/updatePhone`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `license` | `varchar(50) DEFAULT NULL` |
| `phone` | `varchar(10) DEFAULT NULL` |
| `name` | `varchar(50) DEFAULT 'Individuo'` |
| `name2` | `varchar(50) DEFAULT 'Indigente'` |
| `sex` | `varchar(1) NOT NULL DEFAULT 'M'` |
| `bank` | `int(20) NOT NULL DEFAULT 0` |
| `blood` | `int(1) NOT NULL DEFAULT 1` |
| `fines` | `int(20) NOT NULL DEFAULT 0` |
| `prison` | `int(11) NOT NULL DEFAULT 0` |
| `tracking` | `int(30) NOT NULL DEFAULT 0` |
| `spending` | `int(20) NOT NULL DEFAULT 0` |
| `cardlimit` | `int(20) NOT NULL DEFAULT 0` |
| `deleted` | `int(1) NOT NULL DEFAULT 0` |
| `created` | `int(20) NOT NULL DEFAULT 0` *(só em complexo.sql)* |

Chaves: `PRIMARY KEY (`id`)`; `KEY `license` (`license`)`; `KEY `id` (`id`)`

### `chests`

Definida em: ambos. Queries que a usam: `chests/DowngradeChests`, `chests/GetChests`, `chests/UpdateChests`, `chests/UpgradeChests2`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `name` | `varchar(50) NOT NULL` |
| `weight` | `int(10) NOT NULL DEFAULT 0` |
| `perm` | `varchar(50) NOT NULL` |
| `logs` | `tinyint(1) NOT NULL DEFAULT 0` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `id` (`id`)`

### `dependents`

Definida em: ambos. Queries que a usam: `dependents/Add`, `dependents/Check`, `dependents/List`, `dependents/Remove`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `Passport` | `int(10) NOT NULL DEFAULT 0` |
| `Dependent` | `int(10) NOT NULL DEFAULT 0` |
| `Name` | `varchar(50) NOT NULL` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `id` (`id`)`

### `entitydata`

Definida em: ambos. Queries que a usam: `entitydata/GetData`, `entitydata/RemoveData`, `entitydata/SetData`, `summerz/Entitydata`.

| Coluna | Definição |
|---|---|
| `dkey` | `varchar(100) NOT NULL` |
| `dvalue` | `longtext DEFAULT NULL` |

Chaves: `PRIMARY KEY (`dkey`)`; `KEY `dkey` (`dkey`)`

### `fidentity`

Definida em: ambos. Queries que a usam: `fidentity/GetIdentity`, `fidentity/NewIdentity`, `fidentity/Result`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `name` | `varchar(50) NOT NULL DEFAULT ''` |
| `name2` | `varchar(50) NOT NULL DEFAULT ''` |
| `port` | `int(1) NOT NULL DEFAULT 1` |
| `blood` | `int(1) NOT NULL DEFAULT 1` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `id` (`id`)`

### `fines`

Definida em: ambos. Queries que a usam: `fines/Add`, `fines/Check`, `fines/List`, `fines/Remove`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `Passport` | `int(10) NOT NULL DEFAULT 0` |
| `Name` | `varchar(50) NOT NULL` |
| `Date` | `varchar(50) NOT NULL` |
| `Hour` | `varchar(50) NOT NULL` |
| `Value` | `int(11) NOT NULL` |
| `Message` | `longtext DEFAULT NULL` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `id` (`id`)`

### `investments`

Definida em: ambos. Queries que a usam: `investments/Actives`, `investments/Add`, `investments/Check`, `investments/Invest`, `investments/Remove`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `Passport` | `int(10) NOT NULL DEFAULT 0` |
| `Liquid` | `int(20) NOT NULL DEFAULT 0` |
| `Monthly` | `int(20) NOT NULL DEFAULT 0` |
| `Deposit` | `int(20) NOT NULL DEFAULT 0` |
| `Last` | `int(20) NOT NULL DEFAULT 0` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `id` (`id`)`

### `invoices`

Definida em: ambos. Queries que a usam: `invoices/Add`, `invoices/Check`, `invoices/List`, `invoices/Remove`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `Passport` | `int(10) NOT NULL DEFAULT 0` |
| `Received` | `int(10) NOT NULL DEFAULT 0` |
| `Type` | `varchar(50) NOT NULL` |
| `Reason` | `longtext NOT NULL` |
| `Holder` | `varchar(50) NOT NULL` |
| `Value` | `int(11) NOT NULL DEFAULT 0` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `id` (`id`)`

### `org_transactions`

Definida em: só `db.sql`. Queries que a usam: `painel/GetTransactions`, `painel/InsertTransaction`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `name` | `varchar(50) NOT NULL` |
| `Type` | `varchar(50) NOT NULL` |
| `Value` | `int(20) NOT NULL DEFAULT 0` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `id` (`id`)`

### `organizations`

Definida em: só `db.sql`. Queries que a usam: `painel/DowngradeBank`, `painel/GetInformations`, `painel/SetPremium`, `painel/SetSpotify`, `painel/UpdateBuff`, `painel/UpgradeBank`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `name` | `varchar(50) NOT NULL` |
| `bank` | `int(20) NOT NULL DEFAULT 0` |
| `premium` | `int(20) NOT NULL DEFAULT 0` |
| `buff` | `tinyint(1) NOT NULL DEFAULT 0` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `id` (`id`)`

### `painel`

Definida em: só `complexo.sql`. Queries que a usam: `painel/Add`, `painel/List`.

| Coluna | Definição |
|---|---|
| `id` | `int NOT NULL AUTO_INCREMENT` |
| `Permission` | `varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL` |
| `Type` | `varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL` |
| `Value` | `int DEFAULT NULL` |
| `Balance` | `int DEFAULT NULL` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Permission` (`Permission`)`

### `playerdata`

Definida em: ambos. Queries que a usam: `playerdata/GetData`, `playerdata/SetData`, `summerz/Playerdata`.

| Coluna | Definição |
|---|---|
| `Passport` | `int(11) NOT NULL` |
| `dkey` | `varchar(100) NOT NULL` |
| `dvalue` | `longtext DEFAULT NULL` |

Chaves: `PRIMARY KEY (`Passport`,`dkey`)`; `KEY `Passport` (`Passport`)`; `KEY `dkey` (`dkey`)`

### `propertys`

Definida em: ambos. Queries que a usam: `propertys/All`, `propertys/AllUser`, `propertys/Buy`, `propertys/Check`, `propertys/Credentials`, `propertys/Exist`, `propertys/Fridge`, `propertys/Garage`, `propertys/Garages`, `propertys/Keys`, `propertys/Sell`, `propertys/Serial`, `propertys/Tax`, `propertys/Vault`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `Name` | `varchar(20) NOT NULL DEFAULT 'Homes0001'` |
| `Interior` | `varchar(20) NOT NULL DEFAULT 'Middle'` |
| `Keys` | `int(3) NOT NULL DEFAULT 3` |
| `Tax` | `int(20) NOT NULL DEFAULT 0` |
| `Passport` | `int(6) NOT NULL DEFAULT 0` |
| `Serial` | `varchar(10) NOT NULL` |
| `Vault` | `int(6) NOT NULL DEFAULT 1` |
| `Fridge` | `int(6) NOT NULL DEFAULT 1` |
| `Garage` | `longtext NOT NULL DEFAULT '{}'` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `id` (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `Name` (`Name`)`

### `races`

Definida em: ambos. Queries que a usam: `races/Insert`, `races/Ranking`, `races/Records`, `races/Result`, `races/TopFive`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `Race` | `int(3) NOT NULL DEFAULT 0` |
| `Passport` | `int(5) NOT NULL DEFAULT 0` |
| `Name` | `varchar(100) NOT NULL DEFAULT 'Individuo Indigente'` |
| `Vehicle` | `varchar(50) NOT NULL DEFAULT 'Sultan RS'` |
| `Points` | `int(20) NOT NULL DEFAULT 0` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `Race` (`Race`)`

### `taxs`

Definida em: ambos. Queries que a usam: `taxs/Add`, `taxs/Check`, `taxs/List`, `taxs/Remove`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `Passport` | `int(10) NOT NULL DEFAULT 0` |
| `Name` | `varchar(50) NOT NULL` |
| `Date` | `varchar(50) NOT NULL` |
| `Hour` | `varchar(50) NOT NULL` |
| `Value` | `int(11) NOT NULL` |
| `Message` | `longtext DEFAULT NULL` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `id` (`id`)`

### `transactions`

Definida em: ambos. Queries que a usam: `transactions/Add`, `transactions/List`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `Passport` | `int(10) NOT NULL DEFAULT 0` |
| `Type` | `varchar(50) NOT NULL` |
| `Date` | `varchar(50) NOT NULL` |
| `Value` | `int(11) NOT NULL` |
| `Balance` | `int(11) NOT NULL` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `id` (`id`)`

### `vehicles`

Definida em: ambos. Queries que a usam: `vehicles/UserVehicles`, `vehicles/addVehicles`, `vehicles/arrestVehicles`, `vehicles/moveVehicles`, `vehicles/paymentArrest`, `vehicles/plateVehicles`, `vehicles/plateVehiclesUpdate`, `vehicles/removeVehicles`, `vehicles/rentalVehicles`, `vehicles/rentalVehiclesDays`, `vehicles/rentalVehiclesUpdate`, `vehicles/selectVehicles`, `vehicles/temporaryVehicles`, `vehicles/updateVehicles`, `vehicles/updateVehiclesTax`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `Passport` | `int(11) NOT NULL` |
| `vehicle` | `varchar(100) NOT NULL` |
| `tax` | `int(20) NOT NULL DEFAULT 0` |
| `plate` | `varchar(10) DEFAULT NULL` |
| `rental` | `int(20) NOT NULL DEFAULT 0` |
| `arrest` | `int(20) NOT NULL DEFAULT 0` |
| `engine` | `int(4) NOT NULL DEFAULT 1000` |
| `body` | `int(4) NOT NULL DEFAULT 1000` |
| `health` | `int(4) NOT NULL DEFAULT 1000` |
| `fuel` | `int(3) NOT NULL DEFAULT 100` |
| `nitro` | `int(5) NOT NULL DEFAULT 0` |
| `work` | `varchar(5) NOT NULL DEFAULT 'false'` |
| `doors` | `longtext NOT NULL` |
| `windows` | `longtext NOT NULL` |
| `tyres` | `longtext NOT NULL` |
| `temporary` | `varchar(50) DEFAULT 'false'` *(só em complexo.sql)* |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `vehicle` (`vehicle`)`

### `warehouse`

Definida em: ambos. Queries que a usam: `warehouse/Acess`, `warehouse/Buy`, `warehouse/Informations`, `warehouse/Password`, `warehouse/Tax`, `warehouse/Upgrade`.

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `name` | `varchar(50) NOT NULL` |
| `weight` | `int(10) NOT NULL DEFAULT 200` |
| `password` | `varchar(50) NOT NULL` |
| `Passport` | `int(10) NOT NULL DEFAULT 0` |
| `tax` | `int(20) NOT NULL DEFAULT 0` |

Chaves: `PRIMARY KEY (`id`)`; `KEY `Passport` (`Passport`)`; `KEY `id` (`id`)`

## Banco `stormfy` (STORMFYAPI)

### `curtidas`

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `x_player_id` | `varchar(110) NOT NULL` |
| `infos` | `longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`infos`))` |

### `playlists`

| Coluna | Definição |
|---|---|
| `id` | `int(11) NOT NULL AUTO_INCREMENT` |
| `x_player_id` | `varchar(110) NOT NULL` |
| `playlists` | `longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`playlists`))` |

A API lê e grava essas tabelas com `mysql2` (ver [Integrações](Integrações#stormfyapi)).

## Tabelas criadas fora dos SQLs

- O `smartphone` (`[system]`) cria e altera tabelas próprias em tempo de execução: o `server.js` monta `CREATE TABLE IF NOT EXISTS` com nome dinâmico e executa `ALTER TABLE` (por exemplo em `wise_multas`). Essas tabelas não estão documentadas aqui porque o código é um bundle compilado.
- A tabela `prison`, usada pelo recurso `police`, **não é criada por nenhum script** do repositório.
