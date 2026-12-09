# Resolução de problemas

Problemas previsíveis a partir do código. As mensagens exatas do FXServer variam com a versão dos artifacts.

## Conexão

| Sintoma | Causa provável | Onde olhar |
|---|---|---|
| "Conexão perdida com o Complexo, você precisa estar com a STEAM aberta…" | Jogador sem identificador Steam | `queue.lua` (`steamRunning`) e `Lang.Error` em `Global.lua` |
| Mensagem de whitelist com um ID | Conta com `accounts.whitelist = 0` | `base.lua` (`Queue:Connecting`). Libere a conta (ver [Instalação](Instalação#6-whitelist-e-manutenção)) |
| "Banido." | Linha em `banneds` com `time` no futuro | `vRP.Banned` em `base.lua` |
| Mensagem de manutenção | `Maintenance = true` e a identidade não está em `MaintenanceLicenses` | `Global.lua` |
| Servidor lotado com poucos jogadores | `sv_maxclients` baixo | `server.cfg` (ver [Configurando o server.cfg](Configurando-o-server.cfg#sv_maxclients-e-os-limites-da-fila)) |
| Jogador some da fila quando há fila | Possível efeito do campo `priority` ausente: o timeout da fila remove entradas com `priority == nil` | Ver [Limitações](Limitações-conhecidas#fila-e-campo-priority) |
| Erro de função nula na fila | `queue.lua` chama `RemoveFromQueue` e `RemoveFromConnecting`, que não existem (os nomes corretos são `removeQueue` e `removeConnect`) | `queue.lua`, linhas 340–341 |

## Banco de dados

| Sintoma | Causa provável |
|---|---|
| `Unknown column 'serial'` / `'medicplan'` / `'spotify'` | Colunas usadas pelo código e ausentes dos SQLs |
| `Table '...prison' doesn't exist` | Tabela `prison` não é criada por nenhum script |
| `Table '...organizations' doesn't exist` | Importou `complexo.sql`, que não tem `organizations` |
| `Table '...painel' doesn't exist` | Importou `db.sql`, que não tem `painel` |
| `Unknown column 'temporary'` | Importou `db.sql`; o `initial` precisa de `vehicles.temporary` |
| Erro ao rodar `/al`/`/unal`, trocar o modelo masculino/feminino na barbearia ou pagar meia taxa de veículo na garagem | Queries `accounts/updateWhitelist`, `characters/updateSex` e `vehicles/updateVehiclesTaxHalf` são chamadas mas não preparadas em código legível (podem estar no `player.lua` ofuscado) |
| Dados de grupos voltam ao reiniciar | Servidor desligado sem `/save`; cache de `entitydata` não foi gravado |

## Recursos

| Sintoma | Causa provável |
|---|---|
| `stormfy` não inicia | `@ThnAC/natives.lua` no manifest; recurso `ThnAC` ausente |
| Erros em `vRP.Revive`, `arena`, `target` | Recurso/interface `survival` ausente |
| Erros ao abrir certas caixas (`chest`, `inventory`) ou ao guardar/retirar do porta-malas | Exports `helicrash` (`Box`) e `logs` (`customLogs`, em `inventory/server-side/vehicle.lua`) ausentes |
| Notificações não aparecem | Evento `Notify` sem handler legível (provavelmente na `hud` ofuscada) |
| Logs de admin não chegam ao Discord | Chave `Admin` não existe em `Discords` (`vrp/config/Discord.lua`) |
| Menu radial ou dinâmico com comportamento estranho | `radial` e `dynamic` registram a mesma interface Tunnel `dynamic` |
| `ensure [addons]` falha | Pasta `resources/[addons]` ausente |

## STORMFYAPI

| Sintoma | Causa provável |
|---|---|
| Console mostra erro de conexão ao banco | `config.json` → `Database.*`; banco `stormfy` não importado |
| Busca vazia ou 500 | `Sound.ClientId` inválido ou expirado |
| `/client/history` falha | Depende de um IP externo fixo no código |
| Download falha | Depende do serviço `forhub.io` |

## Ferramentas de diagnóstico

- F8 no client para erros de scripts client e NUI.
- `restart <recurso>` no console do servidor para isolar um recurso.
- Comando `admindebug` (Admin nível 1) liga o modo debug do `admin`.
- `mysql_slow_query_warning` para encontrar queries lentas.
