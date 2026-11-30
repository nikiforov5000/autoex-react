import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.scss";
import {
  LANGUAGE_LABELS,
  SUPPORTED_LANGUAGES,
  currentLanguage,
} from "../../config/i18n.config";

const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation();
  const current = currentLanguage();

  return (
    <div className="language-switcher" role="group" aria-label={t("language.label")}>
      {SUPPORTED_LANGUAGES.map((lng) => (
        <button
          key={lng}
          type="button"
          lang={lng}
          className={`language-switcher-button ${lng === current ? "active" : ""}`}
          aria-pressed={lng === current}
          onClick={() => void i18n.changeLanguage(lng)}
        >
          {LANGUAGE_LABELS[lng]}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
