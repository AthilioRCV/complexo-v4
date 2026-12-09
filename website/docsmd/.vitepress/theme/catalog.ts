// Catálogo da página inicial (/).
// Para adicionar uma documentação: crie a pasta docsmd/<slug>/ com um index.md e acrescente um item aqui.
// O número de páginas e a data de atualização são calculados no build (docs.data.ts).

export type Category = 'bases' | 'scripts' | 'bots' | 'ferramentas'
export type Status = 'estavel' | 'beta' | 'descontinuado'

export interface DocEntry {
  slug: string
  name: string
  logo: string // caminho dentro de docsmd/public
  category: Category
  status: Status
  version?: string
  description: string // uma linha; o resto fica dentro da doc
  tags: string[] // no máximo 3
}

export const categories: { id: Category; label: string }[] = [
  { id: 'bases', label: 'Bases FiveM' },
  { id: 'scripts', label: 'Scripts' },
  { id: 'bots', label: 'Bots' },
  { id: 'ferramentas', label: 'Ferramentas' },
]

export const statusLabel: Record<Status, string> = {
  estavel: 'Estável',
  beta: 'Beta',
  descontinuado: 'Descontinuado',
}

export const docs: DocEntry[] = [
  {
    slug: 'cpxv4',
    name: 'CPX V4',
    logo: '/img/server.png',
    category: 'bases',
    status: 'estavel',
    version: 'v4',
    description: 'Base vRP: instalação, configuração, banco de dados e recursos.',
    tags: ['FiveM', 'vRP', 'oxmysql'],
  },
]
