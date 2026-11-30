import "./Navbar.scss";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";

const Navbar = () => {
  const { t } = useTranslation();
  return (
    <header className="section section-navbar">
      <div className="navbar-container">
        <div className="logo-container">
          <a href="/" aria-label="Autoex">
            <img
              src="/images/logo-autoex-old.png"
              alt="Autoex"
              className="logo"
              width="208"
              height="44"
            />
          </a>
        </div>
        <nav className="navbar-list">
          <LanguageSwitcher />
          <div className="navbar-item">
            <a href={`mailto:${t("navbar.email")}`}>{t("navbar.email")}</a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
