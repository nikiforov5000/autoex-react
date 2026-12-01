import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { currentLanguage, languagePath } from "../../config/i18n.config";

const SITE_ORIGIN = "https://autoex.kz";

/**
 * Keeps <html lang>, the title, the description and the canonical URL in the
 * active language after a client-side language switch. The pre-rendered pages
 * already carry the right values; this only matters once the visitor switches.
 */
const DocumentMeta = () => {
  const { t, i18n } = useTranslation();
  const language = currentLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t("meta.title");
    const set = (selector: string, attribute: string, value: string) =>
      document.querySelector(selector)?.setAttribute(attribute, value);
    set('meta[name="description"]', "content", t("meta.description"));
    set('meta[property="og:title"]', "content", t("meta.title"));
    set('meta[property="og:description"]', "content", t("meta.description"));
    set('meta[property="og:url"]', "content", SITE_ORIGIN + languagePath(language));
    set('link[rel="canonical"]', "href", SITE_ORIGIN + languagePath(language));
  }, [language, t, i18n.language]);

  return null;
};

export default DocumentMeta;
