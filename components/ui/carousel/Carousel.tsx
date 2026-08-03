import "./Carousel.css";

type CarouselTrackProps = {
  items: string[];
  repeat?: number;
  className?: string;
};

const CarouselTrack = ({
  items,
  repeat = 6,
  className = "",
}: CarouselTrackProps) => {
  return (
    <div className="clients-wrapper">
      <div className={`clients-track ${className}`}>
        {Array.from({ length: repeat }).flatMap((_, i) =>
          items.map((item, index) => (
            <div className="client-logo" key={`${i}-${index}`}>
              <img src={item} alt="Carousel item" />
            </div>
          )),
        )}
      </div>
    </div>
  );
};

export default CarouselTrack;

// Los logos deben de tener un tamaño de 200 x 200 poruqe sino se rompe
