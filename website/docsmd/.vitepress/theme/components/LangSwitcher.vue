<script setup lang="ts">
// Seletor de idioma com tradução automática.
// Português é o idioma original. Inglês e espanhol usam o tradutor do Google, que só é
// carregado quando o visitante escolhe EN ou ES: em português nenhum script externo é baixado.
// Código, comandos e nomes de arquivo ficam marcados com translate="no" (ver config.mts).
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { getLang, setLang, loadTranslator, type Lang } from '../translate'

defineProps<{ screen?: boolean }>()

const langs: { code: Lang; label: string; short: string }[] = [
  { code: 'pt', label: 'Português', short: 'PT' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'es', label: 'Español', short: 'ES' },
]

const current = ref<Lang>('pt')
const open = ref(false)
const root = ref<HTMLElement | null>(null)

const choose = (code: Lang) => {
  open.value = false
  if (code === current.value) return
  setLang(code)
  // Recarrega para o tradutor aplicar (ou remover) a tradução na página inteira
  window.location.reload()
}

const onDocClick = (e: MouseEvent) => {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false
}
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') open.value = false
}

onMounted(() => {
  current.value = getLang()
  if (current.value !== 'pt') loadTranslator()
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div ref="root" class="lang notranslate" :class="{ screen }" translate="no">
    <button
      class="lang-btn"
      type="button"
      :aria-expanded="open"
      aria-haspopup="listbox"
      aria-label="Mudar idioma"
      @click="open = !open"
    >
      <span class="lang-short">{{ langs.find((l) => l.code === current)?.short }}</span>
      <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>

    <div v-show="open" class="lang-menu" role="listbox" aria-label="Idiomas">
      <button
        v-for="l in langs"
        :key="l.code"
        class="lang-item"
        :class="{ active: l.code === current }"
        type="button"
        role="option"
        :aria-selected="l.code === current"
        @click="choose(l.code)"
      >
        <span class="lang-name">{{ l.label }}</span>
        <span class="lang-code">{{ l.short }}</span>
        <svg v-if="l.code === current" class="check" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <p class="lang-note">Tradução automática do Google</p>
    </div>
  </div>
</template>

<style scoped>
.lang {
  position: relative;
  display: flex;
  align-items: center;
  margin-left: 8px;
}

/* Na barra do topo só a bandeira aparece; o código (PT/EN/ES) fica para leitores de tela */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* No celular o seletor vai para o menu de tela cheia (slot nav-screen) */
@media (max-width: 767px) {
  .lang:not(.screen) {
    display: none;
  }
}

.lang.screen {
  margin: 24px 0 0;
}

.lang-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 8px 0 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease-out, color 0.15s ease-out;
}

.lang-btn:hover,
.lang-btn[aria-expanded='true'] {
  border-color: var(--vp-c-text-1);
  color: var(--vp-c-text-1);
}


.chev {
  width: 14px;
  height: 14px;
  opacity: 0.7;
  transition: transform 0.15s ease-out;
}

.lang-btn[aria-expanded='true'] .chev {
  transform: rotate(180deg);
}

.lang-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 100;
  width: 230px;
  padding: 6px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
}

.lang.screen .lang-menu {
  position: static;
  width: 100%;
  margin-top: 8px;
}

.lang-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 14px;
  color: var(--vp-c-text-1);
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease-out, color 0.15s ease-out;
}

.lang-item:hover {
  background: var(--ath-hover-bg);
  color: var(--vp-c-text-1);
}

.lang-item.active {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.lang-name {
  flex: 1;
}

.lang-code {
  font-size: 12px;
  color: var(--vp-c-text-3);
}


.check {
  width: 16px;
  height: 16px;
  color: var(--vp-c-text-1);
}

.lang-note {
  white-space: normal;
  overflow-wrap: break-word;
  margin: 6px 4px 2px;
  padding-top: 8px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 11.5px;
  line-height: 1.5;
  color: var(--vp-c-text-3);
}
</style>
