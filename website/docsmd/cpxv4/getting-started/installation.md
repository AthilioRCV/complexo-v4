# Instalação

O README menciona "o arquivo de instalação incluído", mas **não existe instalador geral** no repositório. Os únicos scripts de apoio são `server.bat` (inicia o FXServer) e os `.bat`/`.cmd` da `STORMFYAPI`. Os passos abaixo foram montados a partir dos arquivos que existem. Onde falta informação, está indicado.

## 1. Clonar o repositório

```bash
git clone https://github.com/AthilioRCV/complexo-v4.git
cd complexo-v4
```

O repositório tem cerca de 2.700 arquivos versionados, incluindo `STORMFYAPI/node_modules` (cerca de 8 MB).

## 2. Instalar os artifacts do FXServer

`server.bat` espera o executável em `artifacts\FXServer.exe`, relativo à raiz do repositório:

```bat
artifacts\FXServer.exe +set gamename gta5 +exec server.cfg +set onesync_population true
```

A versão dos artifacts **não está documentada no repositório**. O `server.cfg` força a build do jogo `2802`; escolha artifacts compatíveis com ela. **Requer validação do mantenedor.**

## 3. Criar o banco principal

> **Atenção:** os dois scripts SQL do banco principal começam com `DROP TABLE IF EXISTS`. Rode-os **só em um banco vazio**. Em banco com dados, faça backup antes e leia [Backups e migrações](../operations/backups-and-migrations.md).

1. Crie um banco vazio (o nome é livre; ele vai na string de conexão).
2. Escolha **um** dos scripts. Eles são diferentes:

| Script | Tem | Não tem |
|---|---|---|
| `database/complexo.sql` | `painel`, `vehicles.temporary`, `characters.created` | `organizations`, `org_transactions`, `accounts.initial` |
| `resources/vrp/lib/db.sql` | `organizations`, `org_transactions`, `accounts.initial` | `painel`, `vehicles.temporary` |

O código usa tabelas dos dois (por exemplo, `painel` usa `organizations` **e** `painel`; `initial` usa `vehicles.temporary`). Nenhum dos dois cria `prison`, `characters.serial`, `characters.medicplan`, `accounts.spotify`, `accounts.priority` ou `organizations.spotify`. A lista completa está em [Queries preparadas](../development/database-queries.md#divergências-entre-queries-e-schema).

Não há script de migração que una os dois. Criar a estrutura que falta é uma decisão do mantenedor. **Requer validação do mantenedor.**

3. Importe o script escolhido com o seu cliente MySQL (HeidiSQL, mysql CLI etc.).

## 4. Configurar o `server.cfg`

O `server.cfg` do repositório traz valores locais. Substitua-os pelos seus e **não faça commit** das credenciais reais (ver [Segurança](../operations/security.md)).

```cfg
set mysql_connection_string "server=127.0.0.1;uid=USUARIO_DO_BANCO;password=SENHA_DO_BANCO;database=NOME_DO_BANCO;port=3306;charset=utf8mb4"
set steam_webApiKey "SUA_STEAM_WEB_API_KEY"
sv_licenseKey "SUA_CHAVE_CFX"
add_principal identifier.steam:SEU_STEAM_HEX group.admin
```

Cada diretiva está explicada em [server.cfg](../configuration/server-cfg.md).

## 5. Definir o primeiro administrador do jogo

O ACE do `server.cfg` (`add_principal ... group.admin`) libera comandos do **FXServer**. Os comandos do recurso `admin` usam outro mecanismo: o grupo vRP `Admin`, salvo na tabela `entitydata` com a chave `Permissions:Admin`.

Os dois SQLs já inserem:

```sql
INSERT INTO `entitydata` (`dkey`, `dvalue`) VALUES ('Permissions:Admin', '{"1":1}');
```

Isso torna o **passaporte 1** (o primeiro personagem criado) `Administrador` (nível 1). Ver [Grupos e permissões](../configuration/groups-and-permissions.md).

## 6. Whitelist e manutenção

Com `Whitelisted = true` em `resources/vrp/config/Global.lua` (padrão), quem conecta pela primeira vez recebe a mensagem `ReleaseText` com o **ID da conta** (`accounts.id`) e não entra até a coluna `accounts.whitelist` ser verdadeira (`modules/base.lua`, evento `Queue:Connecting`).

O comando `al <id>` do `admin` tenta liberar a conta com `vRP.Query("accounts/updateWhitelist", ...)`, mas **essa query não é preparada em nenhum arquivo legível**. Se ela não estiver no `modules/player.lua` (ofuscado), o comando falha. **Não confirmado.** Até validar, libere a primeira conta direto no banco, atualizando `accounts.whitelist` para `1` na linha com o `id` exibido na mensagem de conexão.

Para manutenção, `Maintenance = true` só deixa entrar as identidades listadas em `MaintenanceLicenses`. O exemplo no repositório é um placeholder (`"SUA STEAM HEX"`).

## 7. Conteúdo externo

- `resources/[addons]`: crie a pasta (mesmo vazia) ou remova `ensure [addons]` do `server.cfg`. O conteúdo original não está no repositório.
- Recursos referenciados e ausentes (`survival`, `ThnAC` e outros): sem eles, partes de `vrp`, `target`, `arena`, `stormfy`, `inventory` e `spawn` podem falhar. Ver [Limitações](../reference/known-limitations.md#dependências-ausentes).

## 8. (Opcional) STORMFYAPI

Só é necessária se você usar o `stormfy`.

1. Importe `resources/[complexo]/STORMFYAPI/database.sql` (cria o banco `stormfy`).
2. Preencha `config.json` com seus valores (`Server.Host`, `Server.Port`, `Database.*`, `Sound.ClientId`, `Sound.MaxResults`).
3. Rode `install.bat` (`npm i`) e depois `start.bat` (`node .`).

O `node_modules` já está versionado; o `npm i` pode atualizar dependências conforme os ranges `^` do `package.json`. Detalhes e riscos em [Integrações](../configuration/integrations.md#stormfyapi).

Próximo passo: [Primeiro start](first-start.md).
