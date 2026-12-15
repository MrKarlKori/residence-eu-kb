import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ruCommon from './locales/ru/common.json';
import ruPages from './locales/ru/pages.json';
import enCommon from './locales/en/common.json';
import enPages from './locales/en/pages.json';
import type { LocalizedText, SupportedLocale } from '../types/content';

export const LANG_STORAGE_KEY = 'rezydent_kb_lang';

const getInitialLanguage = (): SupportedLocale => {
  if (typeof window === 'undefined') return 'ru';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access issues in restricted environments
  }
  return 'ru';
};

const syncDocumentLanguage = (lng: string) => {
  if (typeof document !== 'undefined') {
    const base = lng.split('-')[0];
    document.documentElement.lang = base;
    document.title =
      base === 'en'
        ? 'Knowledge Base: EU Long-Term Resident Permit in Poland'
        : 'База знаний: Карта резидента ЕС в Польше';
  }
};

const initialLng = getInitialLanguage();

void i18n.use(initReactI18next).init({
  resources: {
    ru: {
      common: ruCommon,
      pages: ruPages,
    },
    en: {
      common: enCommon,
      pages: enPages,
    },
  },
  lng: initialLng,
  fallbackLng: 'ru',
  defaultNS: 'common',
  ns: ['common', 'pages'],
  showSupportNotice: false,
  interpolation: {
    escapeValue: false,
  },
});

syncDocumentLanguage(initialLng);

i18n.on('languageChanged', (lng) => {
  syncDocumentLanguage(lng);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lng);
    } catch {
      // Ignore storage access issues
    }
  }
});

/**
 * Resolves a LocalizedText object (or plain string) for the active locale, automatically falling back to Russian.
 */
export function getLocalized(text: string | LocalizedText, lang?: string): string {
  if (typeof text === 'string') return text;
  const normalized = (lang ?? i18n.language ?? 'ru').split('-')[0] as SupportedLocale;
  if (normalized !== 'ru') {
    const candidate = text[normalized];
    if (candidate && candidate.trim().length > 0) {
      return candidate;
    }
  }
  return text.ru;
}

/**
 * Collects all non-empty localized variants for search indexing across languages.
 */
export function getAllLocalizedValues(text: LocalizedText): string {
  return Object.values(text)
    .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    .join(' ');
}

export default i18n;
