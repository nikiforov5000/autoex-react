import { useTranslation } from "react-i18next";
import "./About.scss";

const POINTS = ["experience", "clients", "deadlines"] as const;

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="about">
      <div className="wrapper">
        <h4 className="title">{t("about.title")}</h4>
        <p className="lead">{t("about.lead")}</p>
        <ul className="points">
          {POINTS.map((point) => (
            <li key={point}>{t(`about.points.${point}`)}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default About;
