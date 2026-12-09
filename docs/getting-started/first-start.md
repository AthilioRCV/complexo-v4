# Primeiro start

## Ordem de inicialização

`server.bat` → `FXServer.exe +exec server.cfg` → o `server.cfg` inicia os recursos nesta ordem:

```cfg
start vrp
ensure [system]
ensure [complexo]
ensure [weapons]
ensure [addons]
```

`vrp` sobe primeiro porque quase todos os recursos de `[complexo]` carregam `@vrp/lib/Utils.lua` no manifest e pedem `Proxy.getInterface("vRP")`. Dentro de cada pasta `[...]`, o FXServer não garante uma ordem específica entre os recursos. Os manifests **não declaram `dependencies`**, então a ordem depende só da posição no `server.cfg`.

## O que observar no console

| Mensagem / sintoma | Origem | O que significa |
|---|---|---|
| Erro do `oxmysql` ao conectar | `[system]/oxmysql` | String de conexão errada ou banco fora do ar |
| `Couldn't find resource [addons]` ou similar | `server.cfg` | A pasta `resources/[addons]` não existe. Ver [Instalação](installation.md#7-conteúdo-externo) |
| Erro ao carregar `@ThnAC/natives.lua` | manifest do `stormfy` | Recurso `ThnAC` ausente |
| Erros SQL `Unknown column` ou `Table ... doesn't exist` | queries do vRP e de recursos | Schema incompleto. Ver [Queries preparadas](../development/database-queries.md#divergências-entre-queries-e-schema) |
| `Save no banco de dados terminou, ja pode reiniciar o servidor.` | `vrp/modules/inventory.lua` (evento `SaveServer`) | O salvamento manual terminou |

O texto exato dos erros do FXServer varia com a versão dos artifacts. A tabela descreve o tipo de erro, não a mensagem literal.

## Primeira conexão

O fluxo observado em `vrp/modules/queue.lua` e `vrp/modules/base.lua`:

```mermaid
sequenceDiagram
    participant J as Jogador
    participant Q as queue.lua
    participant B as base.lua
    participant DB as MySQL
    J->>Q: playerConnecting
    Q->>Q: exige identificador steam
    Q->>Q: entra na fila / verifica vagas
    Q->>B: TriggerEvent("Queue:Connecting")
    B->>DB: accounts/Account (cria conta se não existir)
    alt Maintenance = true
        B-->>J: entra só se estiver em MaintenanceLicenses
    else banido (banneds)
        B-->>J: BannedText
    else Whitelisted e accounts.whitelist = 0
        B-->>J: ReleaseText + ID da conta
    else
        B-->>J: conexão liberada
    end
```

Depois disso, o recurso `spawn` mostra a seleção ou criação de personagem. Ao criar o personagem, `vRP.CharacterChosen` dá os itens de `CharacterItens`, o item `identity-<passaporte>` (se `NewItemIdentity`), as roupas de `StartClothes` e grava `Datatable`, `Barbershop` e `Clothings` em `playerdata`.

## Checklist do primeiro boot

1. O console mostra o `vrp` iniciado sem erro de SQL.
2. A conexão chega à mensagem de whitelist com o ID da conta (se `Whitelisted = true`).
3. Depois de liberar a conta, o personagem é criado e aparece no spawn.
4. O primeiro personagem (passaporte 1) tem acesso aos comandos do `admin` (o seed de `entitydata` dá `Admin` nível 1 a ele).
5. Teste `/save` (salva `entitydata` e personagens) antes de reiniciar o servidor pela primeira vez.

Próximo passo: [Atualização](updating.md).
