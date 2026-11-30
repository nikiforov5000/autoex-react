import { useState, type MouseEvent } from "react";
import "./Banner.scss";
import { useTranslation } from "react-i18next";
import VideoBackground from "../VideoBackground/VideoBackground";

export const CONTACT_SECTION_ID = "contact";

const PlayIcon = () => (
  <svg className="icon-play" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
  </svg>
);

const CollapseIcon = () => (
  <svg className="icon-collapse" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M5 10l7-6 7 6M5 14l7 6 7-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Banner = () => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  const goToContact = (e: MouseEvent<HTMLAnchorElement>) => {
    const section = document.getElementById(CONTACT_SECTION_ID);
    if (!section) return; // fall back to the plain anchor jump
    e.preventDefault();
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    section.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
  };

  return (
    <section className={`section section-banner${expanded ? " expanded" : ""}`}>
      <VideoBackground eager />
      <div className="wrapper">
        <div className="banner-text">
          <h1 className="text-white">{t("banner.title")}</h1>
          <h3 className="text-white">{t("banner.subline1")}</h3>
          <p>{t("banner.subline2")}</p>
          <a className="banner-cta" href={`#${CONTACT_SECTION_ID}`} onClick={goToContact}>
            {t("banner.cta")}
          </a>
        </div>
        {/* The reel stays silent in both states; the button only changes the layout. */}
        <button
          type="button"
          className="banner-play"
          onClick={() => setExpanded((open) => !open)}
          aria-expanded={expanded}
        >
          <span className="banner-play-circle">
            <PlayIcon />
            <CollapseIcon />
          </span>
          <span className="banner-play-label">
            {t(expanded ? "banner.collapse" : "banner.play")}
          </span>
        </button>
      </div>
    </section>
  );
};

export default Banner;
