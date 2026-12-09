# Complexo Docs

Site de documentação da base Complexo, feito com [VitePress](https://vitepress.dev).
A página inicial (`/`) pergunta qual documentação abrir. Cada documentação fica numa pasta própria:

| Endereço | Pasta |
|---|---|
| `/` | `docsmd/index.md` (tela de escolha, componente `docsmd/.vitepress/theme/components/DocSelector.vue`) |
| `/cpxv4/...` | `docsmd/cpxv4/` (um arquivo `.md` por página) |

## Rodar no seu PC

```bash
npm install
npm run dev
```

Abre em http://localhost:5173. Para gerar a versão final: `npm run build` (sai em `docsmd/.vitepress/dist`).

## Publicar na Vercel

1. Envie esta pasta para um repositório no GitHub.
2. Na Vercel: **Add New → Project**, escolha o repositório e clique em **Deploy**.
   O `vercel.json` já define o comando de build e a pasta de saída; não precisa mudar nada.

Ou, pela linha de comando: `npx vercel` (e depois `npx vercel --prod`).

## Editar

- **Texto de uma página:** edite o `.md` em `docsmd/cpxv4/`.
- **Nova documentação:** crie `docsmd/<nome>/`, acrescente um item na lista `docs` do `DocSelector.vue` e uma entrada `'/<nome>/'` na `sidebar` do `config.mts`.
- **Logo do card CPX V4:** `docsmd/public/img/server.png`.
- **Menu lateral e topo:** `docsmd/.vitepress/config.mts` (`sidebar` e `nav`).
- **Cores:** `docsmd/.vitepress/theme/custom.css`.
- **Logo:** `docsmd/public/logo.svg`.

Links do texto que apontam para arquivos de código (por exemplo `../../resources/vrp/...`)
viram links para o arquivo no repositório `AthilioRCV/complexo-v4` no GitHub.
