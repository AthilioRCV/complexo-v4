<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import iArrow from 'lucide-static/icons/arrow-up-right.svg?raw'
import iSearch from 'lucide-static/icons/search.svg?raw'
import { docs, categories, statusLabel, type Category } from '../catalog'
import { data as stats } from '../docs.data'

const svg = (raw: string) =>
  raw.replace(/<!--[\s\S]*?-->/g, '').replace(/class="[^"]*"/, 'class="ds-svg" aria-hidden="true"').replace(/stroke-width="2"/, 'stroke-width="1.5"')

const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const fmtDate = (iso?: string) => {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`
}

const items = computed(() =>
  docs.map((d) => ({
    ...d,
    href: withBase(`/${d.slug}/`),
    pages: stats[d.slug]?.pages ?? 0,
    updated: stats[d.slug]?.updated ?? '',
  })),
)

// Abas: só aparecem as categorias que têm alguma documentação
const tabs = computed(() => [
  { id: 'todos' as const, label: 'Todos', count: items.value.length },
  ...categories
    .map((c) => ({ ...c, count: items.value.filter((d) => d.category === c.id).length }))
    .filter((c) => c.count > 0),
])
const tab = ref<Category | 'todos'>('todos')
const query = ref('')

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const filtered = computed(() => {
  const q = norm(query.value.trim())
  return items.value.filter(
    (d) =>
      (tab.value === 'todos' || d.category === tab.value) &&
      (!q || norm([d.name, d.description, ...d.tags].join(' ')).includes(q)),
  )
})

// "Atualizadas recentemente" só faz sentido com várias documentações
const recent = computed(() =>
  items.value.length >= 4
    ? [...items.value].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 4)
    : [],
)
</script>

<template>
  <section class="ds">
    <header class="ds-head">
      <h1 class="ds-title">Documentações</h1>
      <p class="ds-sub">Guias de instalação, configuração e arquitetura dos projetos do Athilio.</p>
      <label class="ds-search">
        <span class="ds-search-ico" v-html="svg(iSearch)"></span>
        <input
          v-model="query"
          type="search"
          placeholder="Buscar documentação"
          aria-label="Buscar documentação"
          @keydown.esc="query = ''"
        />
      </label>
    </header>

    <section v-if="recent.length && !query" class="ds-block">
      <h2 class="ds-h2">Atualizadas recentemente</h2>
      <div class="ds-recent">
        <a v-for="d in recent" :key="d.slug" class="ds-mini" :href="d.href">
          <img class="ds-logo sm" :src="withBase(d.logo)" alt="" width="28" height="28" />
          <span class="ds-mini-name notranslate" translate="no">{{ d.name }}</span>
          <span class="ds-mini-date">{{ fmtDate(d.updated) }}</span>
        </a>
      </div>
    </section>

    <section class="ds-block">
      <nav class="ds-tabs" aria-label="Categorias">
        <button
          v-for="t in tabs"
          :key="t.id"
          type="button"
          class="ds-tab"
          :class="{ active: tab === t.id }"
          :aria-pressed="tab === t.id"
          @click="tab = t.id"
        >
          {{ t.label }}<span class="ds-count">{{ t.count }}</span>
        </button>
      </nav>

      <div class="ds-grid">
        <a v-for="d in filtered" :key="d.slug" class="ds-card" :href="d.href">
          <div class="ds-card-top">
            <img class="ds-logo" :src="withBase(d.logo)" alt="" width="40" height="40" />
            <span class="ds-status" :class="d.status">{{ statusLabel[d.status] }}</span>
          </div>
          <h3 class="ds-name notranslate" translate="no">
            {{ d.name }}<span class="ds-go" v-html="svg(iArrow)"></span>
          </h3>
          <p class="ds-desc">{{ d.description }}</p>
          <ul class="ds-tags notranslate" translate="no">
            <li v-for="t in d.tags.slice(0, 3)" :key="t">{{ t }}</li>
          </ul>
          <p class="ds-meta">
            <span v-if="d.version">{{ d.version }}</span>
            <span>{{ d.pages }} páginas</span>
            <span v-if="d.updated">atualizado em {{ fmtDate(d.updated) }}</span>
          </p>
        </a>
      </div>

      <p v-if="!filtered.length" class="ds-empty">Nenhuma documentação encontrada para "{{ query }}".</p>
    </section>

    <footer class="ds-foot">
      <span class="notranslate" translate="no">Athilio Docs</span>
      <a href="https://github.com/AthilioRCV" target="_blank" rel="noreferrer">GitHub</a>
    </footer>
  </section>
</template>

<style scoped>
.ds {
  max-width: 1080px;
  margin: 0 auto;
  padding: 64px 24px 32px;
}

@media (min-width: 768px) {
  .ds {
    padding: 96px 32px 32px;
  }
}

/* Hero curto */
.ds-title {
  margin: 0;
  font-size: 34px;
  line-height: 1.15;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.ds-sub {
  margin: 8px 0 0;
  font-size: 15px;
  color: var(--vp-c-text-2);
}

.ds-search {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 560px;
  height: 44px;
  margin-top: 24px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.15s ease-out;
}

.ds-search:focus-within {
  border-color: var(--vp-c-brand-1);
}

.ds-search-ico {
  display: inline-flex;
  width: 18px;
  height: 18px;
  color: var(--vp-c-text-3);
}

.ds-search input {
  flex: 1;
  min-width: 0;
  font-size: 15px;
  color: var(--vp-c-text-1);
  background: transparent;
}

.ds-search input::placeholder {
  color: var(--vp-c-text-3);
}

/* Blocos */
.ds-block {
  margin-top: 64px;
}

.ds-h2 {
  margin: 0 0 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

/* Atualizadas recentemente */
.ds-recent {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 10px;
}

.ds-mini {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: background-color 0.15s ease-out;
}

.ds-mini:hover {
  background: var(--ath-surface-hover);
}

.ds-mini-name {
  flex: 1;
  font-size: 14px;
  font-weight: 600;
}

.ds-mini-date {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

/* Abas */
.ds-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.ds-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: -1px;
  padding: 8px 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  border-bottom: 2px solid transparent;
  transition: color 0.15s ease-out, border-color 0.15s ease-out;
}

.ds-tab:hover {
  color: var(--vp-c-text-1);
}

.ds-tab.active {
  color: var(--vp-c-text-1);
  border-bottom-color: var(--vp-c-brand-1);
}

.ds-count {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

/* Grid de 3 colunas */
.ds-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

@media (min-width: 640px) {
  .ds-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 960px) {
  .ds-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.ds-card {
  display: flex;
  flex-direction: column;
  padding: 18px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none;
  transition: background-color 0.15s ease-out;
}

.ds-card:hover {
  background: var(--ath-surface-hover);
}

.ds-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

/* Ícones padronizados: mesmo tamanho, mesmo raio, mesma borda */
.ds-logo {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  object-fit: cover;
  box-shadow: 0 0 0 1px var(--vp-c-divider);
}

.ds-logo.sm {
  width: 28px;
  height: 28px;
  border-radius: 7px;
}

.ds-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.ds-status.estavel::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #30d158;
}

.ds-status.descontinuado {
  color: var(--vp-c-text-3);
}

.ds-name {
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 14px 0 0;
  padding: 0;
  border: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--vp-c-text-1);
}

.ds-go {
  display: inline-flex;
  width: 16px;
  height: 16px;
  color: var(--vp-c-text-3);
  transition: color 0.15s ease-out;
}

.ds-card:hover .ds-go {
  color: var(--vp-c-text-1);
}

.ds-desc {
  margin: 4px 0 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.ds-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
}

.ds-tags li {
  margin: 0;
  padding: 2px 8px;
  font-size: 12px;
  border-radius: 6px;
  color: var(--vp-c-text-2);
  background: var(--ath-hover-bg);
}

.ds-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  margin: auto 0 0;
  padding-top: 14px;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.ds-meta span + span::before {
  content: '·';
  margin-right: 10px;
}

.ds-empty {
  margin: 24px 0 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

/* Rodapé de uma linha */
.ds-foot {
  display: flex;
  gap: 16px;
  margin-top: 96px;
  padding-top: 16px;
  border-top: 0.5px solid var(--vp-c-divider);
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.ds-foot a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.ds-foot a:hover {
  color: var(--vp-c-text-1);
}

:deep(.ds-svg) {
  width: 100%;
  height: 100%;
}
</style>
