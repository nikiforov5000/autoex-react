import "./Footer.scss";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="section section-footer">
      <div className="wrapper">
        <p>
          &copy; {new Date().getFullYear()} Autoex, {t("footer.location")}. {t("footer.legal")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
