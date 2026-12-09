# Wiki da Base CPX ATO 3 (complexo-v4)

Documentação técnica do repositório [`AthilioRCV/complexo-v4`](https://github.com/AthilioRCV/complexo-v4): como instalar, configurar, entender e estender a base.

> [!IMPORTANT]
> A base é **gratuita** e a venda é **proibida** pela [licença](https://github.com/AthilioRCV/complexo-v4/blob/main/LICENSE). Se você pagou por ela, ela foi vendida de forma irregular. Suporte pelo [Discord](https://discord.gg/jsumCFCSvD).

## O que é

Uma base de servidor **FiveM (GTA V)** de roleplay, inspirada no servidor Complexo, escrita em Lua sobre o framework **vRP**. Usa **MySQL/MariaDB** via `oxmysql`, interfaces **NUI** (HTML/CSS/JS) e uma API **Node.js** separada para o player de música.

| Camada | O que a base usa |
|---|---|
| Servidor de jogo | FXServer (os artifacts **não** vêm no repositório) |
| Framework | vRP (manifest `1.6.1`, `lua54`) |
| Banco | MySQL/MariaDB via `oxmysql` 2.7.5 |
| Voz | `pma-voice` |
| Interfaces | NUI em HTML/CSS/JS |
| Serviço externo | `STORMFYAPI` (Node.js + Express) integrada ao SoundCloud |
| Recursos | 98 pastas: 75 em `[complexo]`, 8 em `[system]`, 14 em `[weapons]` e o `vrp` |

## Por onde começar

1. [Requisitos](Requisitos): o que você precisa ter antes de instalar.
2. [Instalação](Instalação): passo a passo do zero.
3. [Configurando o server.cfg](Configurando-o-server.cfg): modelo pronto para copiar.
4. [Primeiro start](Primeiro-start): o que conferir no primeiro boot.

## Todas as páginas

**Começar**
- [Requisitos](Requisitos)
- [Instalação](Instalação)
- [Primeiro start](Primeiro-start)
- [Atualização](Atualização)

**Configuração**
- [Configurando o server.cfg](Configurando-o-server.cfg)
- [Configuração global do vRP](Configuração-global-do-vRP)
- [Grupos e permissões](Grupos-e-permissões)
- [Voz e áudio](Voz-e-áudio)
- [Integrações (Discord, STORMFYAPI, smartphone)](Integrações)

**Arquitetura**
- [Visão geral](Visão-geral)
- [Organização dos recursos](Organização-dos-recursos)
- [Framework vRP](Framework-vRP)
- [Banco de dados](Banco-de-dados)
- [NUI](NUI)

**Recursos (scripts)**
- [Índice de recursos](Recursos)
- [Núcleo, jogador e interface](Recursos-Núcleo-jogador-e-interface)
- [Economia e veículos](Recursos-Economia-e-veículos)
- [Empregos e serviços](Recursos-Empregos-e-serviços)
- [Mundo e atividades](Recursos-Mundo-e-atividades)
- [Administração](Recursos-Administração)
- [Dependências de sistema](Recursos-Dependências-de-sistema)
- [Armas](Recursos-Armas)

**Desenvolvimento**
- [Referência da API vRP](Referência-da-API-vRP)
- [Comandos, eventos e exports](Comandos-eventos-e-exports)
- [Desenvolvimento de NUI](Desenvolvimento-de-NUI)
- [Queries preparadas](Queries-preparadas)
- [Adicionar um recurso](Adicionar-um-recurso)

**Operação**
- [Deploy](Deploy)
- [Backups e migrações](Backups-e-migrações)
- [Resolução de problemas](Resolução-de-problemas)
- [Segurança](Segurança)

**Referência**
- [Catálogo de recursos](Catálogo-de-recursos)
- [Schema do banco](Schema-do-banco)
- [Índice de configurações](Índice-de-configurações)
- [Limitações conhecidas](Limitações-conhecidas)

## Antes de usar em produção

Leia isto antes de abrir o servidor para jogadores:

- **O SQL principal apaga tabelas.** `database/complexo.sql` começa cada tabela com `DROP TABLE IF EXISTS`. Só rode em banco vazio. Ver [Backups e migrações](Backups-e-migrações).
- **Os dois SQLs não cobrem tudo que o código usa.** Existem dois schemas (`database/complexo.sql` e `resources/vrp/lib/db.sql`) e nenhum cria todas as tabelas e colunas das queries. Ver [Queries preparadas](Queries-preparadas#divergências-entre-queries-e-schema).
- **Alguns arquivos são ofuscados.** Parte de `vrp`, `dealership`, `hud`, `inventory` e `stormfy` não pode ser lida nem editada. Ver [Limitações conhecidas](Limitações-conhecidas#código-ofuscado).
- **O `server.cfg` não vem no repositório.** Use o modelo em [Configurando o server.cfg](Configurando-o-server.cfg).
- **Troque webhooks e chaves pelos seus.** Ver [Segurança](Segurança).

## Como ler esta documentação

- **Observado**: confirmado no código ou na configuração, com o caminho do arquivo.
- **Inferência**: dedução a partir de nomes ou contexto, sempre marcada como tal.
- **Não confirmado**: não foi possível provar lendo o código.

Nenhuma senha, token, chave, webhook ou IP aparece nesta wiki.
