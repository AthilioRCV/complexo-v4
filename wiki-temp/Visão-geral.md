# Visão geral da arquitetura

## Componentes

```mermaid
flowchart LR
    subgraph Client["Client FiveM (jogador)"]
        CL[Scripts client dos recursos]
        NUI[NUI: HTML/CSS/JS]
        CL <-->|SendNUIMessage / RegisterNUICallback| NUI
    end

    subgraph Server["FXServer"]
        VRP[vrp<br/>Proxy + Tunnel]
        RES["[complexo]<br/>recursos de jogo"]
        SYS["[system]<br/>oxmysql, pma-voice, PolyZone,<br/>smartphone, xsound, sounds,<br/>screenshot, sessionmanager"]
        WEA["[weapons]<br/>assets"]
        ADD["[addons]<br/>(opcional)"]
        RES -->|Proxy.getInterface vRP| VRP
        VRP -->|exports oxmysql query_async| SYS
    end

    DB[(MySQL / MariaDB<br/>banco principal)]
    SDB[(MySQL<br/>banco stormfy)]
    API[STORMFYAPI<br/>Node.js + Express]
    EXT1[SoundCloud]
    EXT2[forhub.io]
    EXT3[Discord webhooks]

    CL <-->|Tunnel / eventos de rede| RES
    CL <-->|Tunnel vRP| VRP
    SYS --> DB
    NUI -.->|HTTP stormfy, endereço não confirmado| API
    API --> SDB
    API --> EXT1
    API --> EXT2
    VRP -->|PerformHttpRequest| EXT3
```

## Inicialização

```mermaid
flowchart TD
    A[server.bat] --> B["artifacts\FXServer.exe +exec server.cfg"]
    B --> C[start vrp]
    C --> D["ensure [system]<br/>(oxmysql, pma-voice, ...)"]
    D --> E["ensure [complexo]"]
    E --> F["ensure [weapons]"]
    F --> G["ensure [addons] (opcional)"]
    C -.->|vrp precisa do oxmysql para as queries| D
```

O `vrp` é iniciado **antes** do `oxmysql`. Ele não consulta o banco no carregamento dos módulos, só quando chega a primeira conexão ou thread. A primeira consulta é feita pela thread de `modules/prepare.lua` (limpeza de `playerdata`/`entitydata` vazios), que roda logo ao iniciar. Se o `oxmysql` ainda não estiver pronto, essa limpeza pode falhar. **Requer validação** no console do primeiro boot.

## Responsabilidades

| Parte | Papel |
|---|---|
| `resources/vrp` | Framework: estado de jogadores/personagens (`Sources`, `Characters`), fila, identidade, dinheiro, inventário, grupos, salário, Proxy/Tunnel, queries preparadas. Configs globais em `config/` |
| `resources/[complexo]` | 75 recursos de jogo: interface, inventário, empregos, economia, veículos, polícia, propriedades, minigames, player de música |
| `resources/[system]` | Infraestrutura, majoritariamente de terceiros: banco, voz, zonas, áudio, celular, screenshot, sessão |
| `resources/[weapons]` | 14 pacotes de streaming de armas, sem scripts |
| `[addons]` | Pasta opcional para scripts próprios. Não vem no repositório e está no `.gitignore` |
| `STORMFYAPI` | API Node.js separada (não é recurso FiveM) para o player de música |
| `database/` | Script SQL do banco principal |

## Comunicação

| Caminho | Mecanismo | Detalhes |
|---|---|---|
| Recurso (servidor) → vRP | **Proxy** (`Proxy.getInterface("vRP")`) | Chamada síncrona via eventos locais `vRP:proxy`. Ver [Framework vRP](Framework-vRP#proxy-e-tunnel) |
| Client ↔ servidor | **Tunnel** (`Tunnel.bindInterface`/`getInterface`) | Eventos de rede `<nome>:tunnel_req`/`tunnel_res` |
| Client ↔ servidor | Eventos de rede | `TriggerServerEvent`/`TriggerClientEvent` com `RegisterNetEvent`/`RegisterServerEvent` |
| Recurso ↔ recurso | `exports` | Ex.: `exports["bank"]:AddTransactions(...)` chamado por `vrp/modules/money.lua` |
| Client ↔ NUI | `SendNUIMessage` e `RegisterNUICallback` | Ver [NUI](NUI) |
| Servidor → banco | `vRP.Query` → `exports["oxmysql"]:query_async` | Ver [Banco de dados](Banco-de-dados) |
| Estado compartilhado | `GlobalState` e state bags | `GlobalState["Players"]`, `GlobalState.Blackout`, `Player(src).state[Grupo]` |
| Servidor → Discord | `PerformHttpRequest` | Evento `Discord` em `vrp/config/Discord.lua` |

## Acoplamentos importantes

- `vrp/modules/money.lua` chama `exports["bank"]:AddTransactions` a cada `GiveBank`/`RemoveBank`. Sem o recurso `bank`, movimentar dinheiro gera erro.
- `vrp/modules/vrp.lua` obtém o Tunnel `request` (`vRP.Request`) e o Tunnel `survival` (`vRP.Revive`). `survival` não existe no repositório.
- Grande parte das notificações usa o evento client `Notify`, cujo handler não está em código legível (provavelmente na `hud` ofuscada). **Não confirmado.**
