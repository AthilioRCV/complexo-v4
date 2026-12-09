# Backups e migrações

## Os scripts SQL são destrutivos

`database/complexo.sql` e `resources/vrp/lib/db.sql` fazem, para cada tabela:

```text
-- trecho de database/complexo.sql (NÃO execute em banco com dados)
DROP TABLE IF EXISTS `accounts`;
CREATE TABLE IF NOT EXISTS `accounts` ( ... );
```

Rodar qualquer um deles em um banco com dados **apaga as tabelas e todo o conteúdo**. Use-os só para a instalação inicial em um banco vazio.

`STORMFYAPI/database.sql` usa só `CREATE DATABASE IF NOT EXISTS` e `CREATE TABLE IF NOT EXISTS` e não apaga nada.

## Backup

### Antes de qualquer backup

Salve o cache do vRP no banco. O vRP guarda `entitydata` (grupos e dados de servidor) em memória por até 180 minutos. Rode `/save` no jogo (Admin nível 1) ou dispare `SaveServer`, e espere a mensagem `Save no banco de dados terminou, ja pode reiniciar o servidor.` no console.

### Exportar

Com o servidor parado (ou logo após o `/save`):

```bash
mysqldump --single-transaction --routines --triggers -u USUARIO -p NOME_DO_BANCO > backup_$(date +%F).sql
mysqldump --single-transaction -u USUARIO -p stormfy > backup_stormfy_$(date +%F).sql
```

No Windows, o HeidiSQL (usado para exportar o `STORMFYAPI/database.sql`) tem a opção *Exportar banco como SQL*.

### Restaurar

```bash
mysql -u USUARIO -p NOME_DO_BANCO < backup_AAAA-MM-DD.sql
```

Teste a restauração em um banco separado antes de confiar no backup.

## Migrações

O repositório **não tem sistema de migração**, versão de schema nem histórico de alterações de banco.

### Corrigir as divergências conhecidas

As queries do código usam colunas e tabelas que nenhum SQL cria (ver [Queries preparadas](../development/database-queries.md#divergências-entre-queries-e-schema)). Se você decidir criá-las, faça com `ALTER TABLE`/`CREATE TABLE` em um arquivo separado, **depois do backup**. Os tipos não estão definidos no repositório; os exemplos abaixo são **sugestões**, inferidas do uso no código, e precisam de validação do mantenedor:

```sql
-- Sugestão. Valide os tipos antes de aplicar.
ALTER TABLE `characters` ADD COLUMN `serial` VARCHAR(10) NULL;
ALTER TABLE `characters` ADD COLUMN `medicplan` INT(20) NOT NULL DEFAULT 0;
ALTER TABLE `accounts`   ADD COLUMN `spotify` INT(20) NOT NULL DEFAULT 0;
ALTER TABLE `accounts`   ADD COLUMN `priority` INT(11) NOT NULL DEFAULT 0;
```

A tabela `prison` (recurso `police`) precisaria das colunas `id`, `police`, `nuser_id`, `services`, `fines`, `text` e `date`, que são as usadas pelas queries `prison/*`. Tipos não definidos no repositório.

### Unir os dois schemas

Para ter `painel` (só em `complexo.sql`) e `organizations`/`org_transactions` (só em `db.sql`) no mesmo banco, copie **apenas** os blocos `CREATE TABLE` que faltam, **sem** as linhas `DROP TABLE`.

### Boas práticas

1. Um arquivo por alteração, com data no nome (ex.: `database/migrations/2025-05-20_add_priority.sql`).
2. Só `ALTER`/`CREATE ... IF NOT EXISTS`; nada de `DROP` sem revisão.
3. Backup antes; teste em cópia do banco; depois aplique em produção.
