import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import path from 'node:path'

// Repositório onde está o código citado nos links da documentação.
const REPO = 'https://github.com/AthilioRCV/complexo-v4'
const BRANCH = 'main'

// Endereço base do site. Vercel e athiliorcv.github.io: '/'. GitHub Pages de um repositório: '/<repo>/'.
// O workflow .github/workflows/deploy-docs.yml define BASE automaticamente.
const BASE = process.env.BASE || '/'

// Âncoras no estilo do GitHub (mantém acentos), para que links como
// "#divergências-entre-queries-e-schema" continuem funcionando.
const slugify = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-')

// Texto do menu. Nomes de arquivo (ex.: server.cfg) não são traduzidos pelo tradutor do navegador
const label = (text: string) =>
  /\.\w+$/.test(text) ? `<span class="notranslate" translate="no">${text}</span>` : text

export default withMermaid(
  defineConfig({
    base: BASE,
    lang: 'pt-BR',
    title: 'Athilio Docs',
    description: 'Guias de instalação, configuração e arquitetura dos projetos do Athilio.',
    cleanUrls: true,
    lastUpdated: false,
    head: [
      ['link', { rel: 'icon', type: 'image/svg+xml', href: BASE + 'athilio.svg' }],
      ['meta', { name: 'theme-color', content: '#e11d48' }],
    ],

    // Cada documentação é um "locale" do VitePress: assim ela tem título, logo, menu e busca próprios.
    // O seletor de idioma que o VitePress mostraria fica escondido no custom.css.
    locales: {
      root: { label: 'Athilio Docs', lang: 'pt-BR' },
      cpxv4: {
        label: 'Complexo Docs',
        lang: 'pt-BR',
        link: '/cpxv4/',
        title: 'Complexo Docs',
        description: 'Documentação técnica da base FiveM Complexo V4 (vRP, oxmysql, NUI).',
        themeConfig: {
          logo: '/img/server.png',
          siteTitle: 'Complexo Docs',
          socialLinks: [{ icon: 'github', link: REPO }],
          nav: [
            { text: label('Documentações'), link: '/' },
            { text: label('Começar'), link: '/cpxv4/getting-started/requirements' },
            { text: label('Logs do Discord'), link: '/cpxv4/additional/discord-logs' },
            { text: label('Recursos'), link: '/cpxv4/resources/' },
            { text: label('API vRP'), link: '/cpxv4/development/api-reference' },
            { text: label('Referência'), link: '/cpxv4/reference/resource-catalog' },
          ],

          // Ícones: cada item ganha um emoji num "chip" estilizado em theme/custom.css (.sb-ico)
          sidebar: {
            '/cpxv4/': [
            {
              text: label('Introdução'),
              items: [
                { text: label('Visão geral do projeto'), link: '/cpxv4/' },
              ],
            },
            {
              text: label('Começar'),
              items: [
                { text: label('Requisitos'), link: '/cpxv4/getting-started/requirements' },
                { text: label('Instalação'), link: '/cpxv4/getting-started/installation' },
                { text: label('Primeiro start'), link: '/cpxv4/getting-started/first-start' },
                { text: label('Atualização'), link: '/cpxv4/getting-started/updating' },
              ],
            },
            {
              text: label('Configuração'),
              items: [
                { text: label('server.cfg'), link: '/cpxv4/configuration/server-cfg' },
                { text: label('Configuração global do vRP'), link: '/cpxv4/configuration/vrp-global' },
                { text: label('Grupos e permissões'), link: '/cpxv4/configuration/groups-and-permissions' },
                { text: label('Voz e áudio'), link: '/cpxv4/configuration/voice-and-audio' },
                { text: label('Integrações'), link: '/cpxv4/configuration/integrations' },
              ],
            },
            {
              text: label('Configurações adicionais'),
              items: [
                { text: label('Logs do Discord (webhooks)'), link: '/cpxv4/additional/discord-logs' },
                { text: label('Stormfy (player de música)'), link: '/cpxv4/additional/stormfy' },
              ],
            },
            {
              text: label('Arquitetura'),
              items: [
                { text: label('Visão geral'), link: '/cpxv4/architecture/overview' },
                { text: label('Organização dos recursos'), link: '/cpxv4/architecture/resource-layout' },
                { text: label('Framework vRP'), link: '/cpxv4/architecture/framework-vrp' },
                { text: label('Banco de dados'), link: '/cpxv4/architecture/database' },
                { text: label('NUI'), link: '/cpxv4/architecture/nui' },
              ],
            },
            {
              text: label('Recursos'),
              items: [
                { text: label('Índice de recursos'), link: '/cpxv4/resources/' },
                { text: label('Núcleo, jogador e interface'), link: '/cpxv4/resources/core-and-player' },
                { text: label('Administração e gestão'), link: '/cpxv4/resources/administration' },
                { text: label('Economia, comércio e veículos'), link: '/cpxv4/resources/economy-and-vehicles' },
                { text: label('Empregos, serviços e emergência'), link: '/cpxv4/resources/jobs-and-services' },
                { text: label('Mundo, atividades e mídia'), link: '/cpxv4/resources/world-and-activities' },
                { text: label('Dependências de sistema'), link: '/cpxv4/resources/system-dependencies' },
                { text: label('Assets de armas'), link: '/cpxv4/resources/weapons-assets' },
              ],
            },
            {
              text: label('Desenvolvimento'),
              items: [
                { text: label('Referência da API vRP'), link: '/cpxv4/development/api-reference' },
                { text: label('Comandos, eventos e exports'), link: '/cpxv4/development/events-and-exports' },
                { text: label('Desenvolvimento de NUI'), link: '/cpxv4/development/nui-development' },
                { text: label('Queries preparadas'), link: '/cpxv4/development/database-queries' },
                { text: label('Adicionar um recurso'), link: '/cpxv4/development/adding-a-resource' },
              ],
            },
            {
              text: label('Operação'),
              items: [
                { text: label('Deploy'), link: '/cpxv4/operations/deployment' },
                { text: label('Backups e migrações'), link: '/cpxv4/operations/backups-and-migrations' },
                { text: label('Resolução de problemas'), link: '/cpxv4/operations/troubleshooting' },
                { text: label('Segurança'), link: '/cpxv4/operations/security' },
              ],
            },
            {
              text: label('Referência'),
              items: [
                { text: label('Catálogo de recursos'), link: '/cpxv4/reference/resource-catalog' },
                { text: label('Schema do banco'), link: '/cpxv4/reference/database-schema' },
                { text: label('Índice de configurações'), link: '/cpxv4/reference/configuration-index' },
                { text: label('Limitações conhecidas'), link: '/cpxv4/reference/known-limitations' },
              ],
            },
            ],
          },
        },
      },
    },

    markdown: {
      anchor: { slugify },
      toc: { slugify },
      lineNumbers: true,
      languageAlias: { cfg: 'ini' },
      config(md) {
        // Tradução automática (Google/Chrome/Edge/Brave): código não deve ser traduzido.
        // Código inline (`/som`, `server.cfg`) e blocos de código ganham translate="no" + notranslate.
        const inline = md.renderer.rules.code_inline!
        md.renderer.rules.code_inline = (...args) =>
          inline(...args).replace(/^<code/, '<code translate="no" class="notranslate"')
        const fence = md.renderer.rules.fence!
        md.renderer.rules.fence = (...args) =>
          fence(...args).replace(/^(\s*)<div class="language-/, '$1<div translate="no" class="notranslate language-')
        // Links para arquivos fora da documentação (ex.: ../../resources/vrp/...)
        // viram links para o arquivo no GitHub.
        md.core.ruler.after('inline', 'source-links', (state) => {
          const rel: string = state.env.relativePath || ''
          const walk = (tokens: any[]) => {
            for (const t of tokens) {
              if (t.children) walk(t.children)
              if (t.type !== 'link_open') continue
              const href = t.attrGet('href')
              if (!href || /^(https?:|mailto:|#)/.test(href)) continue
              const [file, hash] = href.split('#')
              // Caminho relativo à raiz da documentação; se sair dela, é código do repositório
              // (a documentação fica em docs/ no repositório, um nível abaixo da raiz).
              const resolved = path.posix.normalize(
                path.posix.join(path.posix.dirname(rel.replace(/\\/g, '/').replace(/^cpxv4\//, '')), decodeURI(file)),
              )
              if (!resolved.startsWith('../')) continue
              const target = resolved.slice(3)
              t.attrSet('href', `${REPO}/blob/${BRANCH}/${encodeURI(target)}${hash ? '#' + hash : ''}`)
              t.attrSet('target', '_blank')
              t.attrSet('rel', 'noreferrer')
            }
          }
          walk(state.tokens)
        })
      },
    },

    themeConfig: {
      // Marca da página inicial (/). Dentro de cada documentação, o locale troca título, logo e menus
      logo: '/athilio.svg',
      siteTitle: 'Athilio Docs',
      nav: [],

      socialLinks: [{ icon: 'github', link: 'https://github.com/AthilioRCV' }],

      editLink: {
        // A função roda no navegador: não pode usar variáveis do config (REPO/BRANCH)
        pattern: ({ filePath }) =>
          'https://github.com/AthilioRCV/complexo-v4/edit/main/docs/' + filePath.replace(/^cpxv4\//, ''),
        text: 'Editar esta página no GitHub',
      },

      search: {
        provider: 'local',
        options: {
          translations: {
            button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
            modal: {
              displayDetails: 'Mostrar detalhes',
              resetButtonTitle: 'Limpar busca',
              backButtonTitle: 'Fechar busca',
              noResultsText: 'Nenhum resultado para',
              footer: {
                selectText: 'abrir',
                navigateText: 'navegar',
                closeText: 'fechar',
              },
            },
          },
        },
      },

      outline: { level: [2, 3], label: 'Nesta página' },
      docFooter: { prev: 'Anterior', next: 'Próxima' },
      sidebarMenuLabel: 'Menu',
      returnToTopLabel: 'Voltar ao topo',
      darkModeSwitchLabel: 'Tema',
      lightModeSwitchTitle: 'Mudar para tema claro',
      darkModeSwitchTitle: 'Mudar para tema escuro',
      notFound: {
        title: 'Página não encontrada',
        quote: 'O endereço que você abriu não existe nesta documentação.',
        linkText: 'Voltar ao início',
      },
      // O rodapé é o componente theme/components/SiteFooter.vue
    },

    mermaid: {},

    // Bibliotecas CommonJS usadas pelo Mermaid precisam ser pré-empacotadas no modo dev
    vite: {
      optimizeDeps: {
        include: ['mermaid > fastdom', 'mermaid'],
      },
    },
  }),
)
