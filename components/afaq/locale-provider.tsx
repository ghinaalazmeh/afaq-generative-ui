'use client'

import * as React from 'react'

import { copy, type CopyKey } from '@/lib/afaq/copy'
import type { Bilingual, Lang } from '@/lib/afaq/data'

type LocaleValue = {
  lang: Lang
  dir: 'rtl' | 'ltr'
  setLang: (lang: Lang) => void
  /** UI string by key. */
  t: (key: CopyKey) => string
  /** Bilingual value coming from data. */
  b: (value: Bilingual) => string
  /** Locale-aware number formatting (Arabic-Indic digits in AR). */
  n: (value: number, options?: Intl.NumberFormatOptions) => string
}

const LocaleContext = React.createContext<LocaleValue | null>(null)

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = React.useState<Lang>('en')
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  // Portalled overlays (dropdowns, tooltips) mount outside the React tree, so the
  // document element has to carry the direction as well.
  React.useEffect(() => {
    document.documentElement.dir = dir
    document.documentElement.lang = lang
  }, [dir, lang])

  const value = React.useMemo<LocaleValue>(
    () => ({
      lang,
      dir,
      setLang,
      t: (key) => copy[key][lang],
      b: (v) => v[lang],
      n: (v, options) =>
        new Intl.NumberFormat(lang === 'ar' ? 'ar-SY' : 'en-US', options).format(v),
    }),
    [lang, dir],
  )

  return (
    <LocaleContext.Provider value={value}>
      <div dir={dir} lang={lang} className="contents">
        {children}
      </div>
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = React.useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside LocaleProvider')
  return ctx
}
