import { h, nextTick } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DocSelector from './components/DocSelector.vue'
import LangSwitcher from './components/LangSwitcher.vue'
import './custom.css'

// Marcas e nomes que o tradutor não deve mexer
const protectBrand = () => {
  document
    .querySelectorAll('.VPNavBarTitle, .VPNavBarTitle .title, .ds-name')
    .forEach((el) => {
      el.setAttribute('translate', 'no')
      el.classList.add('notranslate')
    })
}

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      // Seletor de idioma: barra do topo (desktop) e menu de tela cheia (celular)
      'nav-bar-content-after': () => h(LangSwitcher),
      'nav-screen-content-after': () => h(LangSwitcher, { screen: true }),
    }),
  enhanceApp({ app, router }) {
    // Tela inicial (/) que pergunta qual documentação abrir
    app.component('DocSelector', DocSelector)

    if (typeof window === 'undefined') return

    // Não forçar recarregamento na troca de página: o tradutor do Google mexe no endereço
    // (#googtrans) e isso disparava trocas de rota em sequência, recarregando a página sem parar.
    // O tradutor acompanha sozinho o conteúdo novo quando a página muda.
    router.onAfterRouteChange = () => nextTick(protectBrand)
    nextTick(protectBrand)
  },
} satisfies Theme
