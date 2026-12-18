import { createContext } from 'react'
import type { Language } from '../domain/types'
import { ruTranslations } from '../i18n/ru'
import type { Translations } from '../i18n/translations'

export interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
  t: Translations
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'ru',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: ruTranslations,
})
