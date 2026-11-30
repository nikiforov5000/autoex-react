import "./CarouselIndicatorButton.scss";

interface CarouselIndicatorButtonProps {
  direction: "prev" | "next";
  label: string;
  onClick: () => void;
}

const CarouselIndicatorButton = ({
  direction,
  label,
  onClick,
}: CarouselIndicatorButtonProps) => {
  return (
    <button
      type="button"
      className={`carousel-button carousel-button-${direction}`}
      aria-label={label}
      onClick={onClick}
    >
      <img src={`/images/ui/arrow-${direction}.png`} alt="" width="131" height="155" />
    </button>
  );
};

export default CarouselIndicatorButton;
