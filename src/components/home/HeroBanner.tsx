import banner1 from "@/assets/banner1.webp";
import banner2 from "@/assets/banner2.webp";
import { Link } from "@tanstack/react-router";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function HeroBanner() {
  const slides = [
    { id: 1, image: banner1, link: "/shop" },
    { id: 2, image: banner2, link: "/deals" },
  ];

  return (
    <section className="container mx-auto px-3 pb-8 sm:px-4">
      <Carousel opts={{ loop: true }} className="w-full relative group">
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.id}>
              <Link to={slide.link} className="block relative rounded-3xl overflow-hidden shadow-card bg-background w-full transition-transform hover:scale-[1.01] duration-300">
                <img
                  src={slide.image}
                  alt={`Banner ${slide.id}`}
                  className="w-full h-auto object-cover object-center"
                />
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden sm:block absolute top-1/2 -translate-y-1/2 left-4 right-4 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <CarouselPrevious className="absolute -left-2 pointer-events-auto shadow-md bg-white/90 hover:bg-white" />
          <CarouselNext className="absolute -right-2 pointer-events-auto shadow-md bg-white/90 hover:bg-white" />
        </div>
      </Carousel>
    </section>
  );
}
