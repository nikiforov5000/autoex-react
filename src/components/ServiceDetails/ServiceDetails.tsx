import { useTranslation } from "react-i18next";
import Carousel from "../Carousel/Carousel";
import type { Service } from "../../data/services";
import "./ServiceDetails.scss";

interface ServiceDetailsProps {
  service: Service;
}

const ServiceDetails = ({ service }: ServiceDetailsProps) => {
  const { t } = useTranslation();
  const title = t(`services.${service.id}.title`);

  return (
    <div className="service-details">
      <div className="service-details-text">
        <h4 className="text-white">{title}</h4>
        <p className="text-white">{t(`services.${service.id}.description`)}</p>
      </div>
      {/* key resets the carousel to the first slide when the service changes */}
      <Carousel key={service.id} images={service.media} title={title} />
    </div>
  );
};

export default ServiceDetails;
