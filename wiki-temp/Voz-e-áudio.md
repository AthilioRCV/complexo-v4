# Voz e áudio

Quatro recursos cuidam de som: `pma-voice` (voz), `xsound` e `sounds` (efeitos e música) em `[system]`, e `stormfy` (player de música) em `[complexo]`.

## pma-voice

Caminho: [`resources/[system]/pma-voice`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/pma-voice). A versão não está declarada no manifest.

### Modos de proximidade

Definidos em `shared.lua` (`Cfg.voiceModes`):

| Ordem | Alcance (m) | Nome exibido |
|---|---|---|
| 1 | 1.0 | Baixo |
| 2 | 4.0 | Médio |
| 3 | 8.0 | Alto |
| 4 | 16.0 | Muito Alto |
| 5 | 75.0 | Megafone |

### Comandos e teclas (client)

| Comando | Tecla padrão | Arquivo |
|---|---|---|
| `cycleproximity` | `HOME` | `client/commands.lua` |
| `+radiotalk` / `-radiotalk` | `CAPITAL` (Caps Lock) | `client/module/radio.lua` |
| `setvoiceintent` | — | `client/commands.lua` |
| `volume` | — | `client/commands.lua` |

### Convars

O `server.cfg` define:

```cfg
setr voice_syncData 1
setr voice_useNativeAudio true
setr voice_useSendingRangeOnly true
```

Nesta cópia do `pma-voice`, a busca por `GetConvar` nos arquivos Lua não encontrou leitura dessas três convars; a única convar `voice_*` encontrada é `voice_enableMicClicks`. Ou elas são lidas em arquivo não-Lua, ou esta versão foi modificada e as ignora. **Não confirmado.**

### Integração com a HUD e o rádio

O `pma-voice` dispara `hud:Voice` e `hud:Voip`, e o recurso `radio` dispara `hud:Radio`. Os handlers não aparecem no código legível. É provável que estejam nos arquivos ofuscados da `hud`. **Não confirmado.**

## xsound

Caminho: [`resources/[system]/xsound`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/xsound). Licença MIT (`license.txt`, Copyright 2020 Xogy). Biblioteca de áudio com 43 exports.

Configuração em `config.lua`:

| Chave | Valor | Efeito (comentário do arquivo) |
|---|---|---|
| `RefreshTime` | `100` | Frequência de atualização da posição (ms) |
| `interact_sound_file` | `"ogg"` | Formato padrão do emulador de InteractSound |
| `interact_sound_enable` | `false` | Liga o emulador de InteractSound |
| `distanceBeforeUpdatingPos` | `40` | Distância para começar a atualizar a posição |
| `Messages` | textos em inglês | Mensagens do modo streamer e de permissão |
| `AddonList.crewPhone` | `false` | Addon desativado |

O `xsound` dispara `esx:getSharedObject`, um evento do framework ESX. Neste servidor (vRP) ninguém responde a ele.

## sounds

Caminho: [`resources/[system]/sounds`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bsystem%5D/sounds). Toca arquivos de `web-side/sounds` via NUI. O evento `sounds:Private` envia `{ transactionType = "playSound", transactionFile, transactionVolume }` para a NUI.

## stormfy (player de música)

Configuração em dois arquivos do recurso [`stormfy`](https://github.com/AthilioRCV/complexo-v4/tree/main/resources/%5Bcomplexo%5D/stormfy).

### `client.config.lua`

| Chave | Valor | Efeito (comentário do arquivo) |
|---|---|---|
| `refreshRate` | `4` | Atualizações de posição por segundo (o arquivo recomenda até 10) |
| `realism` | `true` | Modo realista |
| `realismIgnore` | `amarokbr` | Modelos ignorados pelo modo realista |
| `baseVolume` | `0.5` | Volume máximo (0 a 1) |
| `dropRadioKey` | `'g'` | Tecla para soltar/pegar a caixa de som |
| `minimumHealth` | `101` | Vida mínima para abrir a NUI |
| `stopOnDeath` | `true` | Para a música ao morrer |
| `blockedInteriors` | vazio | Interiores sem som |
| `isWindowsOpen` | função vazia | Gancho para janelas abertas |
| `notify` | função | Usa o evento `Notify` |

### `server.config.js`

| Chave | Valor | Efeito |
|---|---|---|
| `permission` | `'Admin'` | Permissão para usar o som (checada pelo export `hasPermission` em `adapter.lua`) |
| `command` | `'som'` | Comando de abertura |
| `prop` | `'rojo_jblboombox'` | Modelo da caixa de som (em `stream/`) |
| `maxDistance` | `Infinity` | Distância máxima entre jogador e fonte |
| `dj` | 1 mesa com `permission: 'perm.som'` | Mesa de DJ fixa |
| `range.vehicle` | `'*': 48` e modelos com `[100,150]` | Alcance/volume por modelo |
| `range.radio` | `[20, 50]` | Alcance/volume da caixa portátil |
| `blacklist` | `['spawn_do_veiculo']` | Modelos bloqueados |
| `allowBluetoothOnBikes` | `false` | Bluetooth em motos |

Os comentários de `range.vehicle` não batem com os valores (o comentário diz "24 metros & 50%" ao lado de `[100,150]`). Siga os valores, não os comentários.

`permission: 'perm.som'` não é um grupo do `Groups.lua`. Com o adapter atual, a mesa de DJ não libera ninguém. **Requer validação.**

O `stormfy` depende da [STORMFYAPI](Integrações#stormfyapi) para buscar e tocar músicas.
