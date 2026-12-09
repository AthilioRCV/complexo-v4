// Roda no build: conta as páginas de cada documentação e pega a data do arquivo alterado por último.
import { readdirSync, statSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export interface DocStats {
  pages: number
  updated: string // ISO
}

const root = fileURLToPath(new URL('../../', import.meta.url)) // docsmd/

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : [],
  )

declare const data: Record<string, DocStats>
export { data }

export default {
  watch: ['../../*/**/*.md'],
  load(): Record<string, DocStats> {
    const out: Record<string, DocStats> = {}
    for (const e of readdirSync(root, { withFileTypes: true })) {
      if (!e.isDirectory() || e.name.startsWith('.') || e.name === 'public') continue
      const dir = path.join(root, e.name)
      if (!existsSync(path.join(dir, 'index.md'))) continue
      const files = walk(dir)
      const last = Math.max(...files.map((f) => statSync(f).mtimeMs))
      out[e.name] = { pages: files.length, updated: new Date(last).toISOString() }
    }
    return out
  },
}
