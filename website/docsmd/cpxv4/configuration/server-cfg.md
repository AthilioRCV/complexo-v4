# server.cfg

Explicação de cada diretiva do [`server.cfg`](../../server.cfg) versionado. Valores sensíveis foram trocados por placeholders.

> O arquivo está no `.gitignore`, mas **já foi versionado**, então o Git continua rastreando o arquivo. Ele contém uma string de conexão local e um identificador Steam real. Ver [Segurança](../operations/security.md).

## Rede

| Diretiva | Valor no repositório | Efeito |
|---|---|---|
| `endpoint_add_tcp` | `<IP>:30120` | Endereço e porta TCP do servidor |
| `endpoint_add_udp` | `<IP>:30120` | Endereço e porta UDP do servidor |
| `set sv_endpointprivacy true` | `true` | Esconde o IP dos jogadores para outros jogadores |

## Banco de dados (oxmysql)

| Diretiva | Valor | Efeito |
|---|---|---|
| `set mysql_connection_string` | String local com host local e senha vazia | Conexão usada pelo `oxmysql`. Formato: `server=HOST;uid=USUARIO;password=SENHA;database=BANCO;port=3306;charset=utf8mb4` |
| `set mysql_transaction_isolation_level 2` | `2` | Nível de isolamento das transações do `oxmysql`. O mapeamento do número para o nível (ex.: READ COMMITTED) é definido pelo `oxmysql`; consulte a documentação da versão 2.7.5 |
| `set mysql_slow_query_warning 100` | `100` | Avisa no console quando uma query passa de 100 ms |

## Recursos

```cfg
start vrp
ensure [system]
ensure [complexo]
ensure [weapons]
ensure [addons]
```

`vrp` sobe primeiro. `[addons]` **não existe no repositório** e está no `.gitignore`. Ver [Primeiro start](../getting-started/first-start.md).

## Segurança e permissões do FXServer

| Diretiva | Efeito |
|---|---|
| `sv_scriptHookAllowed 0` | Bloqueia ScriptHook nos clients |
| `#rcon_password` | Comentada: RCON desativado |
| `add_ace group.admin command allow` | O grupo ACE `admin` pode usar todos os comandos |
| `add_ace group.admin command.quit deny` | …exceto `quit` |
| `add_principal identifier.steam:<STEAM_HEX> group.admin` | Coloca um Steam ID no grupo ACE `admin`. **O valor no repositório é um ID real, não reproduzido aqui** |

O grupo ACE `admin` é diferente do grupo vRP `Admin`. Ver [Grupos e permissões](groups-and-permissions.md).

## OneSync

| Diretiva | Efeito |
|---|---|
| `set onesync on` | Ativa OneSync |
| `set onesync_population true` | População (NPCs) sincronizada; o `server.bat` também passa `+set onesync_population true` |
| `set onesync_forceMigration true` | Força migração de entidades entre clients |
| `set onesync_workaround763185 true` | Contorno de um bug conhecido do OneSync |
| `set onesync_distanceCullVehicles true` | Descarta veículos distantes da sincronização |

## Build do jogo

| Diretiva | Efeito |
|---|---|
| `set sv_enforceGameBuild 2802` | Obriga os clients a usar a build 2802 do GTA V |

## Voz (pma-voice)

| Diretiva | Efeito |
|---|---|
| `setr voice_syncData 1` | Convar replicada do `pma-voice` |
| `setr voice_useNativeAudio true` | Áudio nativo do jogo |
| `setr voice_useSendingRangeOnly true` | Usa só o alcance de envio |

Ver [Voz e áudio](voice-and-audio.md).

## Identidade do servidor

| Diretiva | Valor | Efeito |
|---|---|---|
| `sv_hostname` | `Complexo - Ato 2` | Nome na lista de servidores |
| `sets sv_projectName` | `Complexo - Ato 2` | Nome do projeto |
| `sets sv_projectDesc` | `Complexo - Ato 2` | Descrição |
| `sets tags` | `complexo, bahamas, vrp, roleplay` | Tags |
| `sets locale` | `pt-BR` | Idioma |
| `load_server_icon server.png` | — | Ícone (o arquivo `server.png` está na raiz) |
| `sv_master1 ""` | vazio | Não anuncia o servidor na lista principal |
| `sets banner_detail` / `banner_connecting` | vazios | Banners |
| `sets Discord` | URL | Convar informativa |
| `sets Dev` | `Athilio` | Convar informativa |
| `set Grupo` | `Athilio Rework` | Convar informativa (não replicada) |

## Jogadores e chaves

| Diretiva | Valor | Efeito |
|---|---|---|
| `sv_maxclients 4` | `4` | Máximo de jogadores do FXServer |
| `set steam_webApiKey` | placeholder no repositório | Chave da Steam Web API |
| `sv_licenseKey` | placeholder no repositório | Chave de licença Cfx.re |

### `sv_maxclients 4` e os limites da fila

Há três números diferentes no repositório:

| Onde | Valor | Efeito real |
|---|---|---|
| `server.cfg` → `sv_maxclients` | `4` | **Limite efetivo.** O FXServer recusa conexões acima desse número |
| `modules/queue.lua` → `local maxPlayers = 1024` | `1024` | Limite interno da fila (`notFull()`). Com `sv_maxclients 4`, nunca é alcançado |
| `config/Global.lua` → `Queue.Max = 2048` | `2048` | **Não é usado.** `queue.lua` cria uma tabela `local Queue` própria, que esconde a global de `Global.lua` |

O valor `4` parece de teste. **Requer validação do mantenedor** antes de produção.

## Linha de comando

`server.bat`:

```bat
artifacts\FXServer.exe +set gamename gta5 +exec server.cfg +set onesync_population true
```
