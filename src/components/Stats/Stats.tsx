import { useTranslation } from "react-i18next";
import { stats } from "../../data/stats";
import "./Stats.scss";

const Stats = () => {
  const { t } = useTranslation();

  return (
    <section className="section section-stats" aria-label={t("stats.label")}>
      <ul className="wrapper">
        {stats.map((stat) => (
          <li key={stat.id} className="stat">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{t(`stats.${stat.id}`)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Stats;
