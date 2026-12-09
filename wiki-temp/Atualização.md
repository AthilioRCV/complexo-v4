# Atualização

O repositório não traz changelog, tags de versão nem migrações. Atualizar significa trazer commits novos do Git sem perder os dados nem as configurações locais.

## Antes de atualizar

1. **Salve o estado do jogo.** Rode `/save` (exige `Admin` nível 1) ou dispare o evento `SaveServer`. O vRP mantém `entitydata` em cache por até 180 minutos (`modules/inventory.lua`, `srvData` com `timer = 180` e ciclo de 60 s), então desligar o servidor sem salvar pode perder alterações recentes.
2. **Faça backup do banco** (ver [Backups e migrações](Backups-e-migrações)).
3. **Guarde suas configurações locais.** O `server.cfg` está no `.gitignore` e não é tocado pelo `git pull`. Já os arquivos de config dos recursos (`resources/vrp/config/*.lua`, `shared-side/`, `config.json`) são versionados: se você editou algum, o `git pull` pode entrar em conflito com ele.

## Atualizar o código

```bash
git status --short        # veja o que mudou localmente
git stash                 # guarde mudanças locais, se houver
git pull origin main
git stash pop             # reaplique e resolva conflitos
```

## O que nunca rodar de novo

- `database/complexo.sql` e `resources/vrp/lib/db.sql` em um banco com dados: os dois fazem `DROP TABLE IF EXISTS`.
- `STORMFYAPI/install.bat` sem necessidade: `npm i` pode trocar versões dentro dos ranges `^` do `package.json`, e o `node_modules` está versionado.

## Quando um commit mudar o banco

Não há migrações. Se um commit alterar um `.sql`, compare o `CREATE TABLE` novo com o seu banco e aplique só as diferenças com `ALTER TABLE`, depois do backup. Não reimporte o arquivo.

## Depois de atualizar

Siga o [checklist do primeiro boot](Primeiro-start#checklist-do-primeiro-boot) e procure no console erros de SQL e de recursos ausentes.
