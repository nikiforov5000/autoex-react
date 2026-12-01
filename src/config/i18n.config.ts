import i18n from "i18next";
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

/** Locale tags for <html lang>, hreflang and Open Graph. */
export const LANGUAGE_LOCALES: Record<Language, string> = {
  ru: "ru_RU",
  en: "en_US",
  kk: "kk_KZ",
};

/** localStorage key that remembers the visitor's choice. */
export const LANGUAGE_STORAGE_KEY = "autoex-lang";

export const isLanguage = (value: string | undefined | null): value is Language =>
  value !== undefined &&
  value !== null &&
  (SUPPORTED_LANGUAGES as readonly string[]).includes(value);

// Every language is its own URL, so search engines can index each version:
// Russian at "/", the others at "/<lng>/". The pages are pre-rendered at build
// time (scripts/prerender.mjs) and the client only hydrates them.

/** Path of the page in the given language: "/" for Russian, "/en/", "/kk/". */
export const languagePath = (lng: Language): string =>
  lng === DEFAULT_LANGUAGE ? "/" : `/${lng}/`;

/** Language encoded in a URL path, or undefined for the root / unknown paths. */
export const languageFromPath = (pathname: string): Language | undefined => {
  const first = pathname.split("/")[1];
  if (first === "" || first === "index.html") return DEFAULT_LANGUAGE;
  return isLanguage(first) ? first : undefined;
};

/** The language i18next actually resolved, narrowed to the supported set. */
export const currentLanguage = (): Language => {
  const resolved = i18n.resolvedLanguage ?? i18n.language;
  return isLanguage(resolved) ? resolved : DEFAULT_LANGUAGE;
};

const initialLanguage = (): Language =>
  (typeof window !== "undefined" && languageFromPath(window.location.pathname)) ||
  DEFAULT_LANGUAGE;

i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage(),
  supportedLngs: SUPPORTED_LANGUAGES,
  fallbackLng: DEFAULT_LANGUAGE,
  pluralSeparator: "_",
  interpolation: {
    escapeValue: false,
  },
});

const t = i18n.t;

export { t, i18n };
