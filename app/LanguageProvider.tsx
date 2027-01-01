'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { copy, defaultSettings, type Lang } from './i18n'

const LANG_KEY = 'cybercraft_lang'

export type SiteSettings = {
  copyright: string
  program: string
  school: string
}

export type SiteContent = {
  settings: SiteSettings
  ro: (typeof copy)['ro']
  en: (typeof copy)['en']
}

const defaultContent: SiteContent = {
  settings: { ...defaultSettings },
  ro: copy.ro,
  en: copy.en,
}

function isPlain(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function deepMerge<T>(base: T, override: unknown): T {
  if (!isPlain(base) || !isPlain(override)) {
    return (override === undefined ? base : override) as T
  }
  const out: Record<string, unknown> = { ...base }
  for (const [key, value] of Object.entries(override)) {
    out[key] = key in out ? deepMerge(out[key], value) : value
  }
  return out as T
}

function mergeContent(override: unknown): SiteContent {
  const merged = deepMerge(defaultContent, override) as SiteContent
  // Older admin exports stored a password hash inside content.json; keep it
  // out of the published content now that auth lives in the local tool.
  const settings = { ...merged.settings } as Record<string, unknown>
  delete settings.adminHash
  merged.settings = settings as SiteSettings
  return merged
}

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (typeof copy)[Lang]
  settings: SiteContent['settings']
  content: SiteContent
  saveContent: (next: SiteContent) => void
  resetContent: () => void
  importContent: (raw: string) => SiteContent | null
  exportContent: () => string
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'ro',
  setLang: () => {},
  t: copy.ro,
  settings: defaultContent.settings,
  content: defaultContent,
  saveContent: () => {},
  resetContent: () => {},
  importContent: () => null,
  exportContent: () => '{}',
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('ro')
  const [content, setContent] = useState<SiteContent>(defaultContent)

  useEffect(() => {
    let cancelled = false
    try {
      const saved = window.localStorage.getItem(LANG_KEY)
      if (saved === 'ro' || saved === 'en') setLangState(saved)
    } catch { /* storage unavailable */ }
    // public/content.json is the source of truth edited by the local admin
    // tool (tools/admin.py) and published together with the site.
    const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
    fetch(base + '/content.json', { cache: 'no-store' })
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (!cancelled && isPlain(data)) {
          setContent(mergeContent(data))
        }
      })
      .catch(() => { /* no published content file yet */ })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    try { window.localStorage.setItem(LANG_KEY, lang) } catch { /* storage unavailable */ }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])

  const saveContent = useCallback((next: SiteContent) => {
    setContent(mergeContent(next))
  }, [])

  const resetContent = useCallback(() => {
    setContent(mergeContent({}))
  }, [])

  const importContent = useCallback((raw: string): SiteContent | null => {
    try {
      const parsed = JSON.parse(raw)
      if (!isPlain(parsed) || (!isPlain(parsed.ro) && !isPlain(parsed.en))) return null
      const merged = mergeContent(parsed)
      setContent(merged)
      return merged
    } catch {
      return null
    }
  }, [])

  const exportContent = useCallback(() => JSON.stringify(content, null, 2), [content])

  const value = useMemo(() => ({
    lang,
    setLang,
    t: content[lang],
    settings: content.settings,
    content,
    saveContent,
    resetContent,
    importContent,
    exportContent,
  }), [lang, setLang, content, saveContent, resetContent, importContent, exportContent])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
