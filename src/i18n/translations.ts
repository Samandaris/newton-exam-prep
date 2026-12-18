import { ruTranslations } from './ru'
import { kzTranslations } from './kz'
import type { Language } from '../domain/types'

type DeepStringify<T> = T extends string
  ? string
  : { [K in keyof T]: DeepStringify<T[K]> }

export type Translations = DeepStringify<typeof ruTranslations>

export function getTranslations(language: Language): Translations {
  return language === 'kz' ? kzTranslations : ruTranslations
}
