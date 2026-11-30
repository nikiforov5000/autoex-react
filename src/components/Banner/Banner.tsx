import type { MouseEvent } from "react";
import "./Banner.scss";
import { useTranslation } from "react-i18next";

export const CONTACT_SECTION_ID = "contact";

const Banner = () => {
  const { t } = useTranslation();

  const goToContact = (e: MouseEvent<HTMLAnchorElement>) => {
    const section = document.getElementById(CONTACT_SECTION_ID);
    if (!section) return; // fall back to the plain anchor jump
    e.preventDefault();
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    section.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
  };

  return (
    <section className="section section-banner">
      <div className="background-image"></div>
      <div className="wrapper">
        <h1 className="text-center text-white">{t("banner.title")}</h1>
        <h3 className="text-center text-white">{t("banner.subline1")}</h3>
        <p className="text-center">{t("banner.subline2")}</p>
        <a className="banner-cta" href={`#${CONTACT_SECTION_ID}`} onClick={goToContact}>
          {t("banner.cta")}
        </a>
      </div>
    </section>
  );
};

export default Banner;
