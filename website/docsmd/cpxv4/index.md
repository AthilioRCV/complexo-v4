# Documentação técnica — Complexo V4

Documentação do repositório [`AthilioRCV/complexo-v4`](https://github.com/AthilioRCV/complexo-v4), gerada a partir de uma auditoria do código.

## Nome do projeto

O repositório usa três nomes diferentes. Esta documentação chama o projeto de **Complexo V4** (nome do repositório) e registra os outros sem substituí-los:

| Onde | Nome usado |
|---|---|
| `README.md` | Athilio Rework — Base Complexo — Ato 2 |
| `server.cfg` (`sv_hostname`, `sv_projectName`) e `Global.lua` (`ServerName`) | Complexo - Ato 2 |
| `server.cfg` (convars `Dev` e `Grupo`) | `Athilio` e `Athilio Rework` |
| `readme.lua` | Complexo - Ato 2 - Storm Network ("developer Athilio"); seção do banco chamada "Creative Network - Bank" |
| Texto da fila em `modules/queue.lua` | Bahamas Network |

## O que é

Uma base de servidor **FiveM (GTA V)** escrita em Lua sobre o framework **vRP**, com persistência em **MySQL/MariaDB** via `oxmysql`, interfaces **NUI** (HTML/CSS/JS) e uma API **Node.js** separada para o player de música.

| Camada | Detectado no repositório |
|---|---|
| Servidor de jogo | FXServer (os artifacts **não** estão no repositório) |
| Framework | vRP — manifest declara versão `1.6.1`, autor `ImagicTheCat`, `lua54` |
| Banco | MySQL/MariaDB via `oxmysql` 2.7.5 (`query_async`) |
| Voz | `pma-voice` |
| Interfaces | NUI em HTML/CSS/JS (algumas em bundles minificados) |
| Serviço externo | `STORMFYAPI` (Node.js + Express + Axios + mysql2) integrada ao SoundCloud |
| Recursos | 98 diretórios: 75 em `[complexo]`, 8 em `[system]`, 14 em `[weapons]` e o `vrp` |

## Navegação

**Começar**
- [Requisitos](getting-started/requirements.md)
- [Instalação](getting-started/installation.md)
- [Primeiro start](getting-started/first-start.md)
- [Atualização](getting-started/updating.md)

**Configuração**
- [server.cfg](configuration/server-cfg.md)
- [Configuração global do vRP](configuration/vrp-global.md)
- [Grupos e permissões](configuration/groups-and-permissions.md)
- [Voz e áudio](configuration/voice-and-audio.md)
- [Integrações (Discord, STORMFYAPI, smartphone)](configuration/integrations.md)

**Arquitetura**
- [Visão geral](architecture/overview.md)
- [Organização dos recursos](architecture/resource-layout.md)
- [Framework vRP](architecture/framework-vrp.md)
- [Banco de dados](architecture/database.md)
- [NUI](architecture/nui.md)

**Recursos**
- [Índice de recursos](resources/index.md)

**Desenvolvimento**
- [Referência da API vRP](development/api-reference.md)
- [Comandos, eventos e exports](development/events-and-exports.md)
- [Desenvolvimento de NUI](development/nui-development.md)
- [Queries preparadas](development/database-queries.md)
- [Adicionar um recurso](development/adding-a-resource.md)

**Operação**
- [Deploy](operations/deployment.md)
- [Backups e migrações](operations/backups-and-migrations.md)
- [Resolução de problemas](operations/troubleshooting.md)
- [Segurança](operations/security.md)

**Referência**
- [Catálogo de recursos](reference/resource-catalog.md)
- [Schema do banco](reference/database-schema.md)
- [Índice de configurações](reference/configuration-index.md)
- [Limitações conhecidas](reference/known-limitations.md)

## Antes de usar em produção

A auditoria encontrou pontos que impedem ou atrapalham uma instalação limpa. Os principais:

- **O SQL principal apaga tabelas.** `database/complexo.sql` começa cada tabela com `DROP TABLE IF EXISTS`. Ver [Backups e migrações](operations/backups-and-migrations.md).
- **Os dois SQLs não batem com o código.** Existem dois schemas diferentes (`database/complexo.sql` e `resources/vrp/lib/db.sql`) e nenhum cria todas as tabelas e colunas que as queries usam (`prison`, `characters.serial`, `characters.medicplan`, `accounts.spotify`, `accounts.priority`…). Ver [Queries preparadas](development/database-queries.md#divergências-entre-queries-e-schema).
- **Há código ofuscado.** 15 arquivos Lua usam Luraph, incluindo `resources/vrp/modules/player.lua` e a lógica inteira da `dealership` e da `hud`. Esses trechos não puderam ser documentados.
- **Faltam recursos.** `server.cfg` inicia `[addons]`, que não existe no repositório, e o código chama recursos ausentes (`survival`, `ThnAC`, `helicrash`, `logs`). Ver [Limitações conhecidas](reference/known-limitations.md#dependências-ausentes).
- **Há valores sensíveis versionados.** Um webhook do Discord em script client, um webhook no `smartphone/config.json`, um Client ID do SoundCloud, um IP externo fixo na API e um identificador Steam no `server.cfg`. Ver [Segurança](operations/security.md).

## Como ler esta documentação

- **Observado**: confirmado no código ou na configuração, com o caminho do arquivo.
- **Inferência**: dedução a partir de nomes ou contexto; sempre marcada como tal.
- **Não confirmado / Requer validação do mantenedor**: não foi possível provar no código legível.

Nenhum valor de senha, token, chave, webhook ou identificador pessoal foi copiado para esta documentação. O único endereço IP citado é o da API externa que o Stormfy usa, documentado por transparência em [Stormfy](additional/stormfy.md).
