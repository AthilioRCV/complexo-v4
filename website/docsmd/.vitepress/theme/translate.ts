// Tradução automática da documentação (PT original, EN e ES via tradutor do Google).
//
// Como funciona: o tradutor do Google lê o cookie "googtrans" (formato /pt/en) ao carregar e
// traduz a página. O idioma escolhido fica salvo nesse cookie; voltar para PT apaga o cookie.
// O script do Google só é carregado quando o idioma não é PT.

export type Lang = 'pt' | 'en' | 'es'

const COOKIE = 'googtrans'
const ORIGINAL: Lang = 'pt'

export function getLang(): Lang {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[a-z-]+\/([a-z-]+)/i)
  const lang = (m?.[1] || ORIGINAL).toLowerCase()
  return lang === 'en' || lang === 'es' ? lang : ORIGINAL
}

export function setLang(lang: Lang) {
  const host = location.hostname
  // O tradutor pode ter gravado o cookie no domínio atual e no domínio pai (.exemplo.com):
  // grava/apaga nos dois para não sobrar valor antigo.
  const domains = ['', host, '.' + host.split('.').slice(-2).join('.')]
  for (const d of domains) {
    const domain = d ? `; domain=${d}` : ''
    if (lang === ORIGINAL) {
      document.cookie = `${COOKIE}=; path=/${domain}; expires=Thu, 01 Jan 1970 00:00:00 GMT`
    } else {
      document.cookie = `${COOKIE}=/${ORIGINAL}/${lang}; path=/${domain}`
    }
  }
}

export function isTranslated() {
  return typeof document !== 'undefined' && getLang() !== ORIGINAL
}

let loading = false
export function loadTranslator() {
  if (loading || typeof window === 'undefined') return
  loading = true

  const holder = document.createElement('div')
  holder.id = 'google_translate_element'
  holder.style.display = 'none'
  document.body.appendChild(holder)

  ;(window as any).googleTranslateElementInit = () => {
    const g = (window as any).google
    new g.translate.TranslateElement(
      { pageLanguage: ORIGINAL, includedLanguages: 'pt,en,es', autoDisplay: false },
      'google_translate_element',
    )
  }

  const s = document.createElement('script')
  s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
  s.async = true
  document.head.appendChild(s)
}
