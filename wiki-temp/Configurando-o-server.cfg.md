# Configurando o server.cfg

O `server.cfg` **não vem no repositório**: ele está no `.gitignore` porque guarda senha do banco e chaves. Você cria o seu na raiz da base, ao lado do `server.bat`.

## Modelo pronto

Copie, salve como `server.cfg` e troque tudo que está em `MAIÚSCULAS`:

```cfg
# Rede
endpoint_add_tcp "0.0.0.0:30120"
endpoint_add_udp "0.0.0.0:30120"
set sv_endpointprivacy true

# Banco de dados (oxmysql)
set mysql_connection_string "server=127.0.0.1;uid=USUARIO_DO_BANCO;password=SENHA_DO_BANCO;database=NOME_DO_BANCO;port=3306;charset=utf8mb4"
set mysql_transaction_isolation_level 2
set mysql_slow_query_warning 100

# Recursos (a ordem importa: vrp primeiro)
start vrp
ensure [system]
ensure [complexo]
ensure [weapons]
# ensure [addons]   # só se você criar essa pasta

# Segurança e permissões do FXServer
sv_scriptHookAllowed 0
add_ace group.admin command allow
add_ace group.admin command.quit deny
add_principal identifier.steam:SEU_STEAM_HEX group.admin

# OneSync
set onesync on
set onesync_population true
set onesync_forceMigration true
set onesync_workaround763185 true
set onesync_distanceCullVehicles true

# Build do jogo
set sv_enforceGameBuild 2802

# Voz (pma-voice)
setr voice_syncData 1
setr voice_useNativeAudio true
setr voice_useSendingRangeOnly true

# Identidade
sv_hostname "NOME DO SEU SERVIDOR"
sets sv_projectName "NOME DO SEU SERVIDOR"
sets sv_projectDesc "DESCRIÇÃO DO SEU SERVIDOR"
sets tags "vrp, roleplay"
sets locale "pt-BR"
load_server_icon server.png

# Jogadores e chaves
sv_maxclients 48
set steam_webApiKey "SUA_STEAM_WEB_API_KEY"
sv_licenseKey "SUA_CHAVE_CFX"
```

> [!WARNING]
> Nunca faça commit do seu `server.cfg`. Ele já está no `.gitignore`; mantenha assim.

## O que cada parte faz

### Rede

| Diretiva | Efeito |
|---|---|
| `endpoint_add_tcp` / `endpoint_add_udp` | Endereço e porta do servidor (30120 é o padrão do FiveM) |
| `set sv_endpointprivacy true` | Esconde o IP dos jogadores para outros jogadores |

### Banco de dados (oxmysql)

| Diretiva | Efeito |
|---|---|
| `set mysql_connection_string` | Conexão usada pelo `oxmysql`. Formato: `server=HOST;uid=USUARIO;password=SENHA;database=BANCO;port=3306;charset=utf8mb4` |
| `set mysql_transaction_isolation_level 2` | Nível de isolamento das transações do `oxmysql`. O significado de cada número está na documentação do `oxmysql` 2.7.5 |
| `set mysql_slow_query_warning 100` | Avisa no console quando uma query passa de 100 ms |

### Recursos

`vrp` precisa subir primeiro: quase todos os recursos de `[complexo]` carregam `@vrp/lib/Utils.lua` e pedem a interface do vRP. As pastas entre colchetes iniciam tudo que está dentro delas.

A pasta `[addons]` **não existe no repositório**. Se você criar uma para seus próprios scripts, descomente o `ensure [addons]`. Sem a pasta, deixe a linha comentada para não gerar erro no console. Ver [Primeiro start](Primeiro-start).

### Segurança e permissões do FXServer

| Diretiva | Efeito |
|---|---|
| `sv_scriptHookAllowed 0` | Bloqueia ScriptHook nos clients |
| `add_ace group.admin command allow` | O grupo ACE `admin` pode usar todos os comandos do FXServer… |
| `add_ace group.admin command.quit deny` | …exceto `quit` |
| `add_principal identifier.steam:SEU_STEAM_HEX group.admin` | Coloca o seu Steam ID no grupo ACE `admin` |

O grupo ACE `admin` (do FXServer) é **diferente** do grupo vRP `Admin` (dos comandos da base). Ver [Grupos e permissões](Grupos-e-permissões).

### OneSync

| Diretiva | Efeito |
|---|---|
| `set onesync on` | Ativa OneSync |
| `set onesync_population true` | População (NPCs) sincronizada. O `server.bat` também passa `+set onesync_population true` |
| `set onesync_forceMigration true` | Força migração de entidades entre clients |
| `set onesync_workaround763185 true` | Contorno de um bug conhecido do OneSync |
| `set onesync_distanceCullVehicles true` | Descarta veículos distantes da sincronização |

### Build do jogo

`set sv_enforceGameBuild 2802` obriga os clients a usar a build 2802 do GTA V. Os assets e natives da base foram feitos para ela; trocar a build pode quebrar mapas e armas.

### Voz (pma-voice)

| Diretiva | Efeito |
|---|---|
| `setr voice_syncData 1` | Convar replicada do `pma-voice` |
| `setr voice_useNativeAudio true` | Áudio nativo do jogo |
| `setr voice_useSendingRangeOnly true` | Usa só o alcance de envio |

Ver [Voz e áudio](Voz-e-áudio).

### Identidade

| Diretiva | Efeito |
|---|---|
| `sv_hostname` | Nome na lista de servidores |
| `sets sv_projectName` / `sv_projectDesc` | Nome e descrição do projeto |
| `sets tags` / `sets locale` | Tags e idioma |
| `load_server_icon server.png` | Ícone (o `server.png` já está na raiz) |

O nome que aparece **dentro** do jogo (logs do Discord, mensagens) vem de outra variável: `ServerName` em `resources/vrp/config/Global.lua`. Ver [Configuração global do vRP](Configuração-global-do-vRP).

### Jogadores e chaves

| Diretiva | Efeito |
|---|---|
| `sv_maxclients` | **Limite real de jogadores.** O FXServer recusa conexões acima desse número. O máximo depende do seu plano/licença do Cfx.re |
| `set steam_webApiKey` | Chave da Steam Web API (a base exige Steam: `BaseMode = "steam"`) |
| `sv_licenseKey` | Chave de licença do servidor, gerada no portal do Cfx.re |

#### `sv_maxclients` e os limites da fila

A base tem outros dois números de limite, mas o que vale é o do `server.cfg`:

| Onde | Valor | Efeito |
|---|---|---|
| `server.cfg` → `sv_maxclients` | o que você definir | **Limite efetivo** |
| `resources/vrp/modules/queue.lua` → `local maxPlayers = 1024` | `1024` | Limite interno da fila. Na prática nunca é alcançado |
| `resources/vrp/config/Global.lua` → `Queue.Max = 2048` | `2048` | **Não é usado.** `queue.lua` cria uma tabela `Queue` própria que esconde esta |

## Linha de comando

O `server.bat` da raiz inicia o servidor com este arquivo:

```bat
artifacts\FXServer.exe +set gamename gta5 +exec server.cfg +set onesync_population true
```
