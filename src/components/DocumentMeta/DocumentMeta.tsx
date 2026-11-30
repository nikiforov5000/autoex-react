import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { currentLanguage } from "../../config/i18n.config";

/** Keeps <html lang>, the page title and the meta description in the active language. */
const DocumentMeta = () => {
  const { t, i18n } = useTranslation();
  const language = currentLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t("meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("meta.description"));
  }, [language, t, i18n.language]);

  return null;
};

export default DocumentMeta;
