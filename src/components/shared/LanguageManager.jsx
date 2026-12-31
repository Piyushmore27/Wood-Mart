import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { CORE_TRANSLATIONS, RTL_LANGUAGES, TRANSLATE_API_CODE } from '../../i18n/languages'
import { useStore } from '../../store/useStore'

const CACHE_PREFIX = 'woodmart-i18n-v1-'
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'SVG', 'NOSCRIPT', 'CODE', 'PRE'])

function getCache(lang) {
  try {
    return JSON.parse(localStorage.getItem(`${CACHE_PREFIX}${lang}`) || '{}')
  } catch {
    return {}
  }
}

function saveCache(lang, cache) {
  try {
    localStorage.setItem(`${CACHE_PREFIX}${lang}`, JSON.stringify(cache))
  } catch {
    // Ignore storage quota errors
  }
}

function shouldSkipElement(el) {
  if (!el) return true
  if (SKIP_TAGS.has(el.tagName)) return true
  if (el.closest?.('[data-no-translate="true"]')) return true
  return false
}

async function translateBatch(texts, targetLang) {
  const apiLang = TRANSLATE_API_CODE[targetLang] || targetLang
  const results = {}
  const chunkSize = 20

  for (let i = 0; i < texts.length; i += chunkSize) {
    const chunk = texts.slice(i, i + chunkSize)
    await Promise.all(
      chunk.map(async (text) => {
        try {
          const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(apiLang)}&dt=t&q=${encodeURIComponent(text)}`
          const res = await fetch(url)
          const data = await res.json()
          const translated = Array.isArray(data?.[0])
            ? data[0].map((part) => part?.[0] || '').join('')
            : ''
          if (translated && translated.trim()) {
            results[text] = translated.trim()
          }
        } catch {
          // Ignore network failures and keep original/fallback text
        }
      }),
    )
  }
  return results
}

export default function LanguageManager() {
  const language = useStore((state) => state.language || 'en')
  const location = useLocation()
  const originalTextMap = useRef(new WeakMap())
  const originalPlaceholderMap = useRef(new WeakMap())
  const translatedValueMap = useRef(new WeakMap())
  const isApplyingRef = useRef(false)

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = RTL_LANGUAGES.has(language) ? 'rtl' : 'ltr'
  }, [language])

  useEffect(() => {
    const root = document.getElementById('root')
    if (!root) return

    let cancelled = false
    let debounceTimer = null

    const applyTranslations = async () => {
      if (cancelled || isApplyingRef.current) return
      isApplyingRef.current = true

      try {
        const textNodes = []
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
        let node = walker.nextNode()
        while (node) {
          const parent = node.parentElement
          if (!shouldSkipElement(parent)) {
            const raw = node.nodeValue || ''
            if (raw.trim() && /[a-zA-Z]/.test(raw)) {
              const lastTranslated = translatedValueMap.current.get(node)
              if (!originalTextMap.current.has(node) || (lastTranslated !== raw && language === 'en')) {
                originalTextMap.current.set(node, raw)
              } else if (lastTranslated && lastTranslated !== raw) {
                // React updated the node text dynamically
                originalTextMap.current.set(node, raw)
              }
              textNodes.push(node)
            } else if (originalTextMap.current.has(node) && language === 'en') {
              textNodes.push(node)
            }
          }
          node = walker.nextNode()
        }

        const placeholders = Array.from(root.querySelectorAll('input[placeholder], textarea[placeholder]'))
          .filter((el) => !shouldSkipElement(el))

        placeholders.forEach((el) => {
          if (!originalPlaceholderMap.current.has(el)) {
            originalPlaceholderMap.current.set(el, el.getAttribute('placeholder') || '')
          }
        })

        if (language === 'en') {
          textNodes.forEach((textNode) => {
            const orig = originalTextMap.current.get(textNode)
            if (orig !== undefined && textNode.nodeValue !== orig) {
              textNode.nodeValue = orig
              translatedValueMap.current.set(textNode, orig)
            }
          })
          placeholders.forEach((el) => {
            const orig = originalPlaceholderMap.current.get(el)
            if (orig !== undefined && el.getAttribute('placeholder') !== orig) {
              el.setAttribute('placeholder', orig)
            }
          })
          return
        }

        const cache = getCache(language)
        const core = CORE_TRANSLATIONS[language] || {}
        const missing = new Set()

        const getTranslated = (orig) => {
          const trimmed = orig.trim()
          if (!trimmed || !/[a-zA-Z]/.test(trimmed)) return orig
          const hit = core[trimmed] || cache[trimmed]
          if (hit) {
            const leading = orig.match(/^\s*/)?.[0] || ''
            const trailing = orig.match(/\s*$/)?.[0] || ''
            return `${leading}${hit}${trailing}`
          }
          missing.add(trimmed)
          return null
        }

        // First pass: apply cached/core translations immediately
        textNodes.forEach((textNode) => {
          const orig = originalTextMap.current.get(textNode)
          if (!orig) return
          const next = getTranslated(orig)
          if (next && textNode.nodeValue !== next) {
            textNode.nodeValue = next
            translatedValueMap.current.set(textNode, next)
          }
        })

        placeholders.forEach((el) => {
          const orig = originalPlaceholderMap.current.get(el)
          if (!orig) return
          const next = getTranslated(orig)
          if (next && el.getAttribute('placeholder') !== next) {
            el.setAttribute('placeholder', next)
          }
        })

        // Second pass: fetch uncached UI strings and cache them
        if (missing.size > 0) {
          const fetched = await translateBatch(Array.from(missing), language)
          if (cancelled) return
          const updatedCache = { ...cache, ...fetched }
          saveCache(language, updatedCache)

          textNodes.forEach((textNode) => {
            const orig = originalTextMap.current.get(textNode)
            if (!orig) return
            const trimmed = orig.trim()
            const hit = core[trimmed] || updatedCache[trimmed]
            if (hit) {
              const leading = orig.match(/^\s*/)?.[0] || ''
              const trailing = orig.match(/\s*$/)?.[0] || ''
              const next = `${leading}${hit}${trailing}`
              if (textNode.nodeValue !== next) {
                textNode.nodeValue = next
                translatedValueMap.current.set(textNode, next)
              }
            }
          })

          placeholders.forEach((el) => {
            const orig = originalPlaceholderMap.current.get(el)
            if (!orig) return
            const trimmed = orig.trim()
            const hit = core[trimmed] || updatedCache[trimmed]
            if (hit && el.getAttribute('placeholder') !== hit) {
              el.setAttribute('placeholder', hit)
            }
          })
        }
      } finally {
        isApplyingRef.current = false
      }
    }

    const scheduleTranslate = () => {
      window.clearTimeout(debounceTimer)
      debounceTimer = window.setTimeout(() => {
        applyTranslations()
      }, 60)
    }

    applyTranslations()

    const observer = new MutationObserver(() => {
      if (!isApplyingRef.current) {
        scheduleTranslate()
      }
    })
    observer.observe(root, { childList: true, subtree: true, characterData: true })

    return () => {
      cancelled = true
      window.clearTimeout(debounceTimer)
      observer.disconnect()
    }
  }, [language, location.pathname, location.search])

  return null
}
