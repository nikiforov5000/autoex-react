import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.scss";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_LABELS,
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  currentLanguage,
  i18n,
  isLanguage,
  languageFromPath,
  languagePath,
  type Language,
} from "../../config/i18n.config";

const readStoredLanguage = (): Language | undefined => {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isLanguage(stored) ? stored : undefined;
  } catch {
    return undefined;
  }
};

const storeLanguage = (lng: Language) => {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
  } catch {
    // Private mode or storage disabled: the choice just is not remembered.
  }
};

// A returning visitor who picked another language lands on "/" (the Russian
// page, which is also what search engines index) and is moved to their
// language without a reload, once per page load. The URL changes so a refresh
// keeps it; going back in history afterwards stays on the page they left.
let storedLanguageApplied = false;
const applyStoredLanguage = () => {
  if (storedLanguageApplied) return;
  storedLanguageApplied = true;
  const stored = readStoredLanguage();
  if (
    stored &&
    stored !== DEFAULT_LANGUAGE &&
    languageFromPath(window.location.pathname) === DEFAULT_LANGUAGE
  ) {
    window.history.replaceState(null, "", languagePath(stored) + window.location.hash);
    void i18n.changeLanguage(stored);
  }
};

const LanguageSwitcher = () => {
  const { t } = useTranslation();
  const current = currentLanguage();

  useEffect(applyStoredLanguage, []);

  const select = (lng: Language) => {
    storeLanguage(lng);
    window.history.pushState(null, "", languagePath(lng) + window.location.hash);
    void i18n.changeLanguage(lng);
  };

  // Browser back/forward between the language URLs.
  useEffect(() => {
    const onPopState = () => {
      const lng = languageFromPath(window.location.pathname);
      if (lng && lng !== currentLanguage()) void i18n.changeLanguage(lng);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return (
    <div className="language-switcher" role="group" aria-label={t("language.label")}>
      {SUPPORTED_LANGUAGES.map((lng) => (
        <a
          key={lng}
          href={languagePath(lng)}
          hrefLang={lng}
          lang={lng}
          className={`language-switcher-button ${lng === current ? "active" : ""}`}
          aria-current={lng === current ? "page" : undefined}
          onClick={(e) => {
            e.preventDefault();
            select(lng);
          }}
        >
          {LANGUAGE_LABELS[lng]}
        </a>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
