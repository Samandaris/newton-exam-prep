import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { loadLanguage, saveLanguage } from '../domain/storage'
import type { Language } from '../domain/types'
import { getTranslations } from '../i18n/translations'
import { LanguageContext } from './language-context'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => loadLanguage(window.localStorage))
  const t = getTranslations(language)

  useEffect(() => {
    document.documentElement.lang = language === 'kz' ? 'kk' : 'ru'
    document.title = t.meta.title
    saveLanguage(window.localStorage, language)
  }, [language, t.meta.title])

  const value = useMemo(() => ({
    language,
    setLanguage,
    toggleLanguage: () => setLanguage((current) => (current === 'ru' ? 'kz' : 'ru')),
    t,
  }), [language, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
