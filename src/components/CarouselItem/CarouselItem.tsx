import "./CarouselItem.scss";

interface CarouselItemProps {
  src: string;
  alt: string;
}

const CarouselItem = ({ src, alt }: CarouselItemProps) => {
  return (
    <div className="image-container">
      <img src={src} alt={alt} loading="lazy" width="1920" height="1080" />
    </div>
  );
};

export default CarouselItem;
