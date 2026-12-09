# Requisitos

O repositório **não traz uma matriz de versões testadas**. Esta página lista só o que o código exige ou declara. Onde não há evidência, está escrito.

## Obrigatórios

| Componente | Evidência | Versão |
|---|---|---|
| FXServer (artifacts do FiveM) | `server.bat` executa `artifacts\FXServer.exe`; a pasta `artifacts` é ignorada pelo `.gitignore` | Não declarada no repositório. A base usa a build do jogo `2802` (`sv_enforceGameBuild 2802`) |
| Windows (para usar os `.bat`/`.cmd`) | `server.bat`, `STORMFYAPI/install.bat`, `start.bat`, `Ports.cmd` | Não declarada. Em Linux, os scripts precisam ser reescritos |
| MySQL ou MariaDB | `mysql_connection_string` no `server.cfg`; `oxmysql` | Não declarada para o banco principal. O cabeçalho de `STORMFYAPI/database.sql` foi exportado de um MariaDB `10.4.28` (HeidiSQL 12.5) |
| Steam aberta no client do jogador | `Global.lua` usa `BaseMode = "steam"`; `queue.lua` recusa a conexão sem identificador Steam | — |
| Chave de licença do FiveM (Cfx.re) | `sv_licenseKey` no `server.cfg` | — |
| Steam Web API key | `steam_webApiKey` no `server.cfg` | — |

## Opcionais (dependem dos recursos que você usar)

| Componente | Para quê | Evidência |
|---|---|---|
| Node.js + npm | Rodar a `STORMFYAPI` (player de música `stormfy`) | `STORMFYAPI/package.json` (express `^4.18.2`, axios `^1.5.0`, mysql2 `^3.6.0`); `install.bat` roda `npm i` e `start.bat` roda `node .`. Versão do Node não declarada |
| Banco `stormfy` | Likes e playlists da `STORMFYAPI` | `STORMFYAPI/database.sql` cria o banco `stormfy` |
| Client ID do SoundCloud | Busca e dados das músicas | `STORMFYAPI/config.json` → `Sound.ClientId` |
| Webhooks do Discord | Logs | `resources/vrp/config/Discord.lua`, `megazord/shared-side/shared.lua`, `smartphone/config.json` |

## Conteúdo externo que o repositório espera

| Item | Situação |
|---|---|
| `artifacts/` | Ignorado pelo Git. Baixe os artifacts do FXServer à parte |
| `resources/[addons]/` | Opcional. Está no `.gitignore`; crie se quiser separar seus próprios scripts |
| `server.cfg` | Não vem no repositório. Use o modelo em [Configurando o server.cfg](Configurando-o-server.cfg) |
| Recursos `survival`, `ThnAC`, `helicrash`, `logs`, `nyo_modules` | Referenciados no código, ausentes do repositório. Ver [Limitações](Limitações-conhecidas#dependências-ausentes) |

## Portas

| Porta | Uso | Evidência |
|---|---|---|
| 30120 TCP/UDP | FXServer | `endpoint_add_tcp`/`endpoint_add_udp` no `server.cfg` |
| Porta da `STORMFYAPI` | API Node | `config.json` → `Server.Port` (valor não reproduzido) |
| 3000, 3306, 8080, 80 | Liberadas no firewall pelo `Ports.cmd` | Ver o alerta sobre a 3306 em [Segurança](Segurança#portas) |

Próximo passo: [Instalação](Instalação).
