import "./CarouselIndicator.scss";

interface CarouselIndicatorProps {
  isActive: boolean;
  label: string;
  onClick: () => void;
}

const CarouselIndicator = ({ isActive, label, onClick }: CarouselIndicatorProps) => {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-label={label}
      className={`indicator ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      <span className="line"></span>
    </button>
  );
};

export default CarouselIndicator;
