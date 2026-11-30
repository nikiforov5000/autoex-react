import "./ServiceItem.scss";
import { useTranslation } from "react-i18next";
import type { Service } from "../../data/services";

interface ServiceItemProps {
  service: Service;
  onClick: () => void;
  isSelected: boolean;
}

const ServiceItem = ({ service, onClick, isSelected }: ServiceItemProps) => {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      onClick={onClick}
      className="item"
      aria-pressed={isSelected}
    >
      <p className={`text-center ${isSelected ? "text-white" : ""}`}>
        {t(`services.${service.id}.title`)}
      </p>
    </button>
  );
};

export default ServiceItem;
