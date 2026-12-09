# Índice de configurações

Onde cada configuração fica e o que ela controla. Valores sensíveis aparecem como "valor sensível — não reproduzido". Para detalhes, siga os links de cada grupo.

Legenda de *Pode alterar?*: **Sim** = efeito comprovado e seguro de mudar; **Cuidado** = afeta dados ou outros recursos; **Validar** = efeito não confirmado no código legível.

## Servidor (FXServer)

Detalhes em [server.cfg](../configuration/server-cfg.md).

| Chave | Arquivo | Tipo / valor padrão | Efeito comprovado | Pode alterar? | Observações |
|---|---|---|---|---|---|
| `endpoint_add_tcp` / `endpoint_add_udp` | `server.cfg` | `<IP>:30120` | Endereço e porta | Sim | — |
| `mysql_connection_string` | `server.cfg` | string | Conexão do `oxmysql` | Sim | Valor sensível — não reproduzido. Fora do Git |
| `mysql_transaction_isolation_level` | `server.cfg` | `2` | Isolamento do `oxmysql` | Cuidado | Ver documentação do oxmysql 2.7.5 |
| `mysql_slow_query_warning` | `server.cfg` | `100` (ms) | Aviso de query lenta | Sim | — |
| `start` / `ensure` | `server.cfg` | `vrp`, `[system]`, `[complexo]`, `[weapons]`, `[addons]` | Ordem dos recursos | Cuidado | `[addons]` ausente |
| `sv_scriptHookAllowed` | `server.cfg` | `0` | Bloqueia ScriptHook | Sim | — |
| `add_ace` / `add_principal` | `server.cfg` | grupo ACE `admin` | Comandos do FXServer | Sim | Steam ID real — não reproduzido |
| `onesync*` | `server.cfg` | `on` + 4 opções | OneSync | Cuidado | — |
| `sv_endpointprivacy` | `server.cfg` | `true` | Esconde IPs | Sim | — |
| `sv_enforceGameBuild` | `server.cfg` | `2802` | Build obrigatória | Cuidado | Afeta assets e natives |
| `voice_*` (`setr`) | `server.cfg` | 3 convars | Validar | Validar | Não lidas no Lua do `pma-voice` |
| `sv_hostname`, `sv_projectName`, `sv_projectDesc`, `tags`, `locale`, ícone, banners | `server.cfg` | ver página | Identidade | Sim | — |
| `sv_maxclients` | `server.cfg` | `4` | **Limite efetivo** de jogadores | Sim | Parece valor de teste |
| `steam_webApiKey`, `sv_licenseKey` | `server.cfg` | placeholders | Chaves | Sim | Fora do Git |

## Framework (vRP)

Detalhes em [Configuração global](../configuration/vrp-global.md).

| Chave | Arquivo | Tipo / valor padrão | Efeito comprovado | Pode alterar? | Observações |
|---|---|---|---|---|---|
| `Whitelisted` | `vrp/config/Global.lua` | bool, `true` | Exige whitelist | Sim | — |
| `Maintenance`, `MaintenanceText`, `MaintenanceLicenses` | `Global.lua` | `false`, texto, tabela | Modo manutenção | Sim | Chaves com o identificador do `BaseMode` |
| `BaseMode` | `Global.lua` | `"steam"` | Identificador das contas | **Não** sem migração | Ver BaseMode |
| `SalarySeconds` | `Global.lua` | `1800` | Intervalo do salário | Sim | — |
| `BannedText`, `ReleaseText`, `ServerName`, `Lang` | `Global.lua` | textos | Mensagens | Sim | — |
| `BackPrison` | `Global.lua` | `vec3` | Saída da prisão | Sim | — |
| `BackpackWeightDefault` | `Global.lua` | `30` | Peso da mochila | Sim | — |
| `NewItemIdentity`, `CharacterItens`, `StartClothes` | `Global.lua` | `true`, tabela, tabela | Kit do personagem novo | Sim | — |
| `BlackoutTime`, `BlackoutText` | `Global.lua` | `600000`, texto | Blackout | Sim | — |
| `GroupBlips`, `ClientState` | `Global.lua` | tabelas | Blips e state bags por grupo | Sim | `Mechanic` não existe em `Groups.lua` |
| `UsableF7` | `Global.lua` | `true` | Habilita `PassportEnable` no client | Sim | — |
| `CombatLogMinutes`, `SpawnCoords`, `WipeBackpackDeath`, `CleanDeathInventory`, `ConsumeHunger`, `ConsumeThirst`, `CooldownHungerThrist` | `Global.lua` | ver página | Validar | Validar | Sem leitor legível |
| `Queue` | `Global.lua` | tabela, `Max = 2048` | Nenhum | — | Sombreada por `local Queue` em `queue.lua` |

## Grupos e permissões

Detalhes em [Grupos e permissões](../configuration/groups-and-permissions.md).

| Chave | Arquivo | Tipo / valor padrão | Efeito comprovado | Pode alterar? | Observações |
|---|---|---|---|---|---|
| `Groups[<nome>].Parent` | `vrp/config/Groups.lua` | tabela | Grupos aceitos por `HasGroup` | Cuidado | Recursos dependem dos nomes |
| `Groups[<nome>].Hierarchy` | `Groups.lua` | lista | Cargos (índice 1 = topo) | Cuidado | Mudar a ordem muda níveis de quem já está no grupo |
| `Groups[<nome>].Salary` | `Groups.lua` | lista | Salário por cargo | Sim | — |
| `Groups[<nome>].Type` | `Groups.lua` | `"Work"` | `vRP.GetUserType` | Sim | — |
| Membros | tabela `entitydata`, `dkey = Permissions:<Grupo>` | JSON | Quem está no grupo | Cuidado | Seed: `Permissions:Admin = {"1":1}` |

## Inventário, itens e veículos

| Chave | Arquivo | Tipo | Efeito | Pode alterar? | Observações |
|---|---|---|---|---|---|
| Lista de itens | `vrp/config/Item.lua` | `local List` (~400 itens) + funções `item*` | Nome, peso, tipo, máximo, munição, descrição | Sim | Carregado no client também |
| Imagens dos itens | `vrp/config/inventory/*.png` | ~757 arquivos | Ícones | Sim | — |
| Lista de veículos | `vrp/config/Vehicle.lua` | `local List` + `VehicleIndexByName` | Dados dos veículos | Sim | — |
| Recompensas do rolepass | `vrp/config/Rewards.lua` | 31 entradas | Item por dia | Sim | — |
| Garagens | `[complexo]/garages/shared-side/shared.lua` | `Garages`, `GaragesCoords`, `PremiumGaragesVehicles` | Locais e veículos | Sim | ~4.450 linhas |
| Concessionária | `[complexo]/dealership/shared/config.lua` | `CONFIG.SHOWROOM_*`, `TEST_DRIVE_*`, `VEHICLE_CUSTOM_COLORS` | Showroom e test drive (60 s) | Validar | Lógica ofuscada |
| Oficina | `[complexo]/lscustoms/config.lua` | `vehicleCustomisation*`, preços, opções | Peças e preços | Sim | — |

## Spawn, mundo e atividades

| Chave | Arquivo | Tipo | Efeito | Pode alterar? | Observações |
|---|---|---|---|---|---|
| `Races` | `[complexo]/races/shared-side/shared.lua` | tabela (~6.200 linhas) | Circuitos | Sim | — |
| `Objects` | `[complexo]/farmer/shared-side/shared.lua` | tabela | Pontos de coleta | Sim | — |
| `Config.Homes`, `Config.ServiceStart` | `[complexo]/cleaner/config.lua` | tabela, `vec3` | Casas e tarefas | Sim | — |
| `Dataset`, `Locations` | `[complexo]/tattooshop/shared-side/shared.lua` | tabelas | Tatuagens e lojas | Sim | — |
| `MenuOptions` | `[complexo]/dynamic/shared/cfg.lua` e `radial/shared/cfg.lua` | tabelas | Opções dos menus | Sim | — |
| `Legends` | `[complexo]/painel/shared-side/shared.lua` | tabela | Legenda do painel | Sim | — |
| `Config.DefaultDifficulty`, `DefaultPinAmount`, `LockpickStrength` | `[complexo]/t3_lockpick/config.lua` | números | Dificuldade do lockpick | Sim | — |
| `Config.OxigenRecharges` | `[complexo]/hud/client-side/config.lua` | — | Recargas de oxigênio | Validar | Lógica da HUD ofuscada |
| Câmera livre | `[complexo]/freecam/client-side/config.lua` | ~160 linhas | Parâmetros da câmera | Sim | — |

## Voz e áudio

Detalhes em [Voz e áudio](../configuration/voice-and-audio.md).

| Chave | Arquivo | Tipo / valor padrão | Efeito comprovado | Pode alterar? | Observações |
|---|---|---|---|---|---|
| `Cfg.voiceModes` | `[system]/pma-voice/shared.lua` | 5 modos (1 a 75 m) | Alcance da voz | Sim | — |
| `config.*` | `[system]/xsound/config.lua` | 6 chaves | Biblioteca de áudio | Sim | — |
| `Config.*` | `[complexo]/stormfy/client.config.lua` | 10 chaves | Player de música (client) | Sim | — |
| `module.exports` | `[complexo]/stormfy/server.config.js` | permissão `Admin`, comando `som`, alcances | Player de música (servidor) | Sim | `perm.som` não existe |

## Integrações

Detalhes em [Integrações](../configuration/integrations.md).

| Chave | Arquivo | Tipo | Efeito comprovado | Pode alterar? | Observações |
|---|---|---|---|---|---|
| `Discords[<chave>]` | `vrp/config/Discord.lua` | URLs (vazias) | Destino dos logs | Sim | Enviado ao client. Falta a chave `Admin` |
| `Discords["Entrou"]` | `[complexo]/player/client-side/core.lua` | URL | Nenhum efeito no client | Remover | Valor sensível — não reproduzido |
| `Webhook` | `[complexo]/megazord/shared-side/shared.lua` | URL (vazia) | Capturas de tela | Sim | Enviado ao client |
| `webhookURL` e demais | `[system]/smartphone/config.json` | JSON | Celular | Sim | Webhook sensível — não reproduzido |
| `Sound.*`, `Server.*`, `Database.*` | `[complexo]/STORMFYAPI/config.json` | JSON | API de música | Sim | Client ID sensível — não reproduzido |
