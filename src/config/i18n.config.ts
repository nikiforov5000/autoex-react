import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import ru from "../locales/ru/translation.json";
import en from "../locales/en/translation.json";
import kk from "../locales/kk/translation.json";

// Russian is the reference file: `satisfies` fails the build when another
// locale is missing a key that exists in Russian.
export const resources = {
  ru: { translation: ru },
  en: { translation: en satisfies typeof ru },
  kk: { translation: kk satisfies typeof ru },
} as const;

// Order here is the order of the switch in the navbar: KZ | EN | RU.
export const SUPPORTED_LANGUAGES = ["kk", "en", "ru"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "ru";

/** Short labels for the switcher. Kazakh uses the ISO code `kk` internally. */
export const LANGUAGE_LABELS: Record<Language, string> = {
  ru: "RU",
  en: "EN",
  kk: "KZ",
};

/** localStorage key that remembers the visitor's choice. */
export const LANGUAGE_STORAGE_KEY = "autoex-lang";

export const isLanguage = (value: string | undefined): value is Language =>
  value !== undefined && (SUPPORTED_LANGUAGES as readonly string[]).includes(value);

/** The language i18next actually resolved, narrowed to the supported set. */
export const currentLanguage = (): Language => {
  const resolved = i18n.resolvedLanguage ?? i18n.language;
  return isLanguage(resolved) ? resolved : DEFAULT_LANGUAGE;
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: SUPPORTED_LANGUAGES,
    fallbackLng: DEFAULT_LANGUAGE,
    // "en-US" from the browser resolves to "en".
    load: "languageOnly",
    nonExplicitSupportedLngs: true,
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      caches: ["localStorage"],
    },
    pluralSeparator: "_",
    interpolation: {
      escapeValue: false,
    },
  });

const t = i18n.t;

export { t, i18n };
