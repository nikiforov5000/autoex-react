import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./Carousel.scss";
import CarouselItem from "../CarouselItem/CarouselItem";
import CarouselIndicator from "../CarouselIndicator/CarouselIndicator";
import CarouselIndicatorButton from "../CarouselIndicatorButton/CarouselIndicatorButton";

interface CarouselProps {
  images: readonly string[];
  /** Used in the accessible labels of slides and indicators. */
  title: string;
}

const Carousel = ({ images, title }: CarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useTranslation();

  const total = images.length;
  const nextImage = () => setCurrentIndex((i) => (i + 1) % total);
  const prevImage = () => setCurrentIndex((i) => (i - 1 + total) % total);
  const slideLabel = (index: number) =>
    t("carousel.slide", { title, n: index + 1, total });

  return (
    <div className="service-carousel-container">
      <div
        className="carousel"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <CarouselItem key={image} src={image} alt={slideLabel(index)} />
        ))}
      </div>
      {total > 1 && (
        <div className="carousel-controls-container">
          <div className="indicators" role="tablist">
            {images.map((image, index) => (
              <CarouselIndicator
                key={image}
                isActive={index === currentIndex}
                label={slideLabel(index)}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
          <CarouselIndicatorButton
            direction="prev"
            label={t("carousel.prev")}
            onClick={prevImage}
          />
          <CarouselIndicatorButton
            direction="next"
            label={t("carousel.next")}
            onClick={nextImage}
          />
        </div>
      )}
    </div>
  );
};

export default Carousel;
