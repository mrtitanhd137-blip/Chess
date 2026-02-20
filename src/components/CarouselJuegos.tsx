// src/components/CarouselJuegos.tsx
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

// Importar módulos desde swiper/modules (forma correcta)
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Importar CSS de módulos (opcional pero recomendado)
import "swiper/css/navigation";
import "swiper/css/pagination";

const videojuegos = [
  { id: 1, nombre: "Doom", img: "/public/doom.jpg" },
  { id: 2, nombre: "Ciber", img: "/public/ciber.jpg" },
  { id: 3, nombre: "The Last of Us", img: "/public/thelast.png" },
  { id: 4, nombre: "Sekiro", img: "/public/sekiro.jpg" },
  // ➤ Agrega más juegos si quieres
];

const CarouselJuegos: React.FC = () => {
  return (
    <div className="w-full max-w-5xl mx-auto mt-8">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={2}
        navigation          // Flechas
        pagination={{ clickable: true }} // Puntos clicables
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
      >
        {videojuegos.map((juego) => (
          <SwiperSlide key={juego.id}>
            <div className="relative rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 hover:cursor-pointer">
              <img
                src={juego.img}
                alt={juego.nombre}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 text-white p-2 text-center font-bold">
                {juego.nombre}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CarouselJuegos;
