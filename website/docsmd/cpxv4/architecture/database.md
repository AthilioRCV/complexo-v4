# Banco de dados

## Bancos

| Banco | Criado por | Acessado por |
|---|---|---|
| Principal (nome livre, definido na string de conexão) | `database/complexo.sql` **ou** `resources/vrp/lib/db.sql` | `oxmysql` (vRP e recursos) e o bundle do `smartphone` |
| `stormfy` | `resources/[complexo]/STORMFYAPI/database.sql` | `STORMFYAPI` via `mysql2` |

Os dois bancos são independentes. Não misture as tabelas da STORMFYAPI no banco principal.

## Acesso a partir do Lua

```mermaid
flowchart LR
    R[Recurso] -->|vRP.Query nome, params| V[vrp/modules/base.lua]
    V -->|Prepares nome| V
    V -->|"exports.oxmysql:query_async(sql, params)"| O[oxmysql]
    O --> DB[(MySQL)]
```

- `vRP.Prepare(Nome, SQL)` só guarda o SQL numa tabela Lua.
- `vRP.Query(Nome, Params)` executa `exports["oxmysql"]:query_async(Prepares[Nome], Params)` e devolve as linhas (ou o resultado do `UPDATE`/`INSERT`).
- Se o nome não foi preparado, o SQL passado é `nil` e a query falha.

Lista completa em [Queries preparadas](../development/database-queries.md).

## Modelo de dados

```mermaid
erDiagram
    accounts ||--o{ characters : "license"
    accounts ||--o{ banneds : "license"
    characters ||--o{ playerdata : "id = Passport"
    characters ||--o{ vehicles : "id = Passport"
    characters ||--o{ propertys : "id = Passport"
    characters ||--o{ warehouse : "id = Passport"
    characters ||--o{ fines : "id = Passport"
    characters ||--o{ taxs : "id = Passport"
    characters ||--o{ invoices : "id = Passport"
    characters ||--o{ transactions : "id = Passport"
    characters ||--o{ investments : "id = Passport"
    characters ||--o{ dependents : "id = Passport"
    characters ||--o{ races : "id = Passport"
    organizations ||--o{ org_transactions : "name"
```

**Não há chaves estrangeiras** nos SQLs. As relações acima foram deduzidas das queries (`WHERE Passport = @Passport`, `WHERE license = @license`) e da forma como `base.lua` carrega o personagem. São relações lógicas, não restrições do banco.

## Identificadores

| Termo no código | Coluna | Origem |
|---|---|---|
| License / Identity | `accounts.license`, `characters.license`, `banneds.license` | Identificador do jogador com o prefixo `BaseMode` (Steam hex por padrão) |
| Passport | `characters.id` e as colunas `Passport` das outras tabelas | ID do personagem |
| ID da conta | `accounts.id` | Exibido na mensagem de whitelist |

## Armazenamento chave-valor

| Tabela | Chave | Uso observado |
|---|---|---|
| `playerdata` | (`Passport`, `dkey`) | `Datatable` (estado do personagem), `Barbershop`, `Clothings`, `Tatuagens`, `Ammos`, `Attachs` (chaves literais encontradas no código legível) |
| `entitydata` | `dkey` | `Permissions:<Grupo>` (membros dos grupos) e dados de recursos via `vRP.GetSrvData/SetSrvData` |

Na inicialização, `prepare.lua` apaga as linhas de `playerdata` e `entitydata` cujo valor é `[]` ou `{}`.

## Prazos em timestamp Unix

Várias colunas guardam um **instante futuro** em segundos Unix: `vehicles.tax`, `vehicles.rental`, `vehicles.arrest`, `propertys.Tax`, `warehouse.tax`, `accounts.premium`, `banneds.time`, `investments.Last`. Exemplos: imposto de veículo novo = `UNIX_TIMESTAMP() + 604800` (7 dias); aluguel e renovações = `+ 2592000` (30 dias); ban = `+ 86400 * dias`.

## Investimentos

Uma thread do recurso `bank` (`server-side/core.lua`) executa `investments/Actives` a cada hora. A query só altera linhas com `Last` vencido, somando `10%` de `(Deposit + Liquid)` em `Monthly` e `2,5%` em `Liquid`, e adia `Last` em 24 h. Na prática, cada investimento rende uma vez por dia.

## Schemas e divergências

Ver [Schema do banco](../reference/database-schema.md) (colunas, diferenças entre os dois SQLs) e [Queries preparadas](../development/database-queries.md#divergências-entre-queries-e-schema).
