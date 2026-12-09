# Deploy

O repositório só tem scripts para **Windows** (`server.bat`, `.bat`/`.cmd` da STORMFYAPI). Não há Dockerfile, serviço do sistema nem script para Linux.

## Estrutura esperada na máquina

```text
complexo-v3/
├── artifacts/            FXServer (baixado à parte)
├── server.cfg            com credenciais reais (fora do Git)
├── server.bat
├── database/
└── resources/
    ├── vrp/
    ├── [system]/
    ├── [complexo]/
    ├── [weapons]/
    └── [addons]/         conteúdo externo (ausente no repositório)
```

## Ordem de subida

1. **MySQL/MariaDB** rodando, com o banco principal criado (e o `stormfy`, se for usar a API).
2. **STORMFYAPI** (opcional): `start.bat` dentro da pasta do recurso.
3. **FXServer**: `server.bat`.

Dentro do FXServer: `vrp` → `[system]` → `[complexo]` → `[weapons]` → `[addons]` (ver [Primeiro start](../getting-started/first-start.md)).

## Linux

Não há instruções no repositório. A adaptação mínima seria trocar `server.bat` por um script com os mesmos argumentos usando os artifacts Linux do FXServer (`run.sh`), e rodar a STORMFYAPI com `npm install` + `node .`. **Não testado; requer validação do mantenedor.**

## Reinício

1. `/save` (ou evento `SaveServer`) e espere a mensagem de fim do salvamento.
2. Pare o FXServer.
3. Inicie de novo com `server.bat`.

O vRP grava o `Datatable` de cada jogador ao desconectar e em `SaveServer`. Os dados de servidor (`entitydata`) dependem do cache e do `SaveServer`: um desligamento sem salvar pode perder até 180 minutos de alterações em grupos e dados de recursos.

## Firewall

Abra só o que precisa: **30120 TCP/UDP** para o FiveM. Não use o `STORMFYAPI/Ports.cmd` como está (ele abre a 3306 do MySQL). Ver [Segurança](security.md#portas-abertas-pelo-portscmd).

## Logs

- Console do FXServer (stdout da janela do `server.bat`).
- `oxmysql` avisa queries lentas acima de 100 ms (`mysql_slow_query_warning 100`).
- Discord via webhooks (ver [Integrações](../configuration/integrations.md#discord-webhooks)).
- `vRP.Archive(Arquivo, Texto)` grava linhas em arquivos de texto no servidor (usado pelo `postit`).
