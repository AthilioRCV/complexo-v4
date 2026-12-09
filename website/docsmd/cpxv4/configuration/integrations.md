# Integrações

Integrações com serviços fora do FXServer encontradas no código. Nenhum valor real (URL, token, client ID, IP) é reproduzido.

## Discord (webhooks)

Há três lugares que enviam logs ao Discord:

| Onde | Lado | Configuração | Observação |
|---|---|---|---|
| `resources/vrp/config/Discord.lua` | **client e servidor** (o vRP carrega `config/*` nos dois) | Tabela `Discords` com as chaves `Connect`, `Disconnect`, `Airport`, `Deaths`, `Police`, `Paramedic`, `Gemstone`, `Login` (todas vazias no repositório) | Handler do evento `Discord(Hook, Message, Color)` usa `PerformHttpRequest` |
| `resources/[complexo]/player/client-side/core.lua` | **client** | Tabela `Discords` com a chave `Entrou` **preenchida** com um webhook real | Também redefine o handler `Discord`. `PerformHttpRequest` é nativa de servidor, então esse envio no client provavelmente não funciona, mas a URL fica exposta a todos os jogadores |
| `resources/[complexo]/megazord/shared-side/shared.lua` | client e servidor | `Webhook = ""` | Usado para enviar capturas de tela via `screenshot` |
| `resources/[system]/smartphone/config.json` | servidor (bundle) | `webhookURL` **preenchido** | Ver seção do smartphone |

### Chaves usadas e chaves configuradas

O código dispara `TriggerEvent("Discord", "<chave>", ...)` com estas chaves:

| Chave | Ocorrências | Existe em `Discord.lua`? |
|---|---|---|
| `Admin` | 27 (recurso `admin`) | **Não** |
| `Gemstone` | 2 | Sim |
| `Connect` | 1 | Sim |
| `Disconnect` | 1 | Sim |
| `Deaths` | 1 | Sim |

Os logs de administração usam a chave `Admin`, que não existe em `Discords`. Para recebê-los, acrescente a chave:

```lua
Discords = {
    ["Admin"] = "URL_DO_WEBHOOK",
    -- ...
}
```

Como `Discord.lua` também é enviado aos clients, **qualquer URL colocada nele fica visível para os jogadores**. O ideal é mover os webhooks para um arquivo só de servidor ou para convars de servidor (`set`, não `setr`/`sets`). Ver [Segurança](../operations/security.md).

`vrp/modules/base.lua` também dispara `discordLogs` (no login), e `police` dispara o mesmo evento. Nenhum handler `discordLogs` foi encontrado no código legível.

## STORMFYAPI

API Node.js em [`resources/[complexo]/STORMFYAPI`](../../resources/%5Bcomplexo%5D/STORMFYAPI). Não é recurso FiveM: roda com `node .` (`start.bat`).

### Configuração (`config.json`)

| Chave | Tipo | Uso no `index.js` |
|---|---|---|
| `Server.Host` | string | Só aparece no log de inicialização |
| `Server.Port` | string | Porta do `app.listen` |
| `Database.Host` / `User` / `Password` / `Database` | string | Conexão `mysql2` (banco `stormfy`) |
| `Sound.ClientId` | string | `client_id` das chamadas à API do SoundCloud |
| `Sound.MaxResults` | string | Limite da busca |

No repositório, `Sound.ClientId` está **preenchido** e `Database.Password` está vazio. Os valores não foram copiados para cá.

Exemplo com placeholders:

```json
{
  "Sound": { "ClientId": "SEU_CLIENT_ID", "MaxResults": "20" },
  "Server": { "Host": "127.0.0.1", "Port": "PORTA" },
  "Database": { "Host": "127.0.0.1", "User": "USUARIO", "Password": "SENHA", "Database": "stormfy" }
}
```

### Endpoints

Todos registrados em `index.js`. **Nenhum tem autenticação.** O jogador é identificado só pelo cabeçalho `x-player-id`, enviado por quem chama.

| Método | Rota | Entrada | Resposta | Persistência / externo |
|---|---|---|---|---|
| GET | `/client/history` | — | JSON de um arquivo remoto | Busca `history.json` em um **IP externo fixo** no código |
| POST | `/client/history` | — | Igual ao GET | Igual ao GET |
| POST | `/client/likes/:id` | cabeçalho `x-player-id`; `:id` = ID da faixa | Lista de likes atualizada (200) ou erro (500) | SoundCloud (dados da faixa); tabela `curtidas` |
| GET | `/client/playlist` | query `songs` = IDs separados por vírgula | Lista de faixas; 400 sem `songs` | SoundCloud |
| GET | `/client/likes` | cabeçalho `x-player-id` | Likes do jogador ou `[]` | tabela `curtidas` |
| GET | `/client/playlists` | cabeçalho `x-player-id` | Playlists ou `[]` | tabela `playlists` |
| POST | `/client/playlists` | cabeçalho `x-player-id`; corpo `{ name, image_url }` | Playlist criada | tabela `playlists` |
| POST | `/client/playlists/:playlistId/:songId` | cabeçalho `x-player-id` | Playlist atualizada; 404 se não achar | tabela `playlists` |
| POST | `/client/download` | corpo `{ songs: [ids] }` | Lista com URL de download; 400 se `songs` não for array | SoundCloud + **serviço de terceiros `forhub.io`** |
| GET | `/client/search` | query `title` | Lista de faixas | SoundCloud |

Observações:

- `GET /client/playlists` está registrada **duas vezes**. O Express usa a primeira; a segunda nunca responde.
- `title` em `/client/search` entra na URL sem `encodeURIComponent`.
- As queries SQL usam placeholders `?` do `mysql2`.
- Erros retornam `500` com `{ error: "..." }` em português.
- O arquivo `history.json` local do recurso não é usado pela rota `/client/history`, que busca a versão remota.

Não exponha esta API à internet sem autenticação. Ver [Segurança](../operations/security.md#stormfyapi).

## stormfy (client/servidor FiveM)

- `client.lua` é **ofuscado (Luraph)** e `server.js` é minificado. Só `client.config.lua`, `server.config.js` e `adapter.lua` são legíveis. Ver [Voz e áudio](voice-and-audio.md#stormfy-player-de-música).
- `adapter.lua` exporta `hasPermission(source, permission)`: com o `vrp` iniciado, usa `vRP.getUserId`/`vRP.Passport` e `vRP.hasPermission`/`vRP.HasPermission`; senão tenta `nyo_modules` (ausente).
- O manifest carrega `@ThnAC/natives.lua`. O recurso `ThnAC` não existe no repositório.
- O endereço que a NUI usa está fixo em `dist/app.js` (`baseURL`) e aponta para um **IP externo na porta 3000**, não para a `STORMFYAPI` local. Detalhes, riscos e como trocar em [Stormfy](../additional/stormfy.md#conexões-externas).

## smartphone

[`resources/[system]/smartphone`](../../resources/%5Bsystem%5D/smartphone): `server.js` é um bundle de ~200 KB. O que dá para confirmar:

- `config.json` define apps (WhatsApp, Yellow Pages, Tinder, Instagram, banco, campo minado, Tor, Twitter etc.), servidores de upload e vídeo, som, `webhookURL` (**preenchido**), contas verificadas do Instagram, `services` (5 serviços de chamada), apps premium e `base`.
- O código cria tabelas com nome dinâmico (`CREATE TABLE IF NOT EXISTS`) e altera tabelas (`ALTER TABLE`) ao rodar. Essas tabelas não estão nos SQLs do repositório.
- `vrp/modules/vrp.lua` trata `smartphone:service_request` (chamados para serviços) e `vrp/modules/money.lua` trata `smartphone:onPayFine`.

## SoundCloud e forhub.io

Usados só pela STORMFYAPI. O `/client/download` envia o link da faixa ao `forhub.io` e devolve a URL de download extraída da resposta. Verifique os termos de uso dos dois serviços antes de manter essa função.

## Steam

`steam_webApiKey` no `server.cfg` e o `BaseMode = "steam"` (ver [Configuração global](vrp-global.md#basemode-e-identificadores)).
