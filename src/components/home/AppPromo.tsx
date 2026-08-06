import banner3 from "@/assets/banner3.webp";
import { Link } from "@tanstack/react-router";

export function AppPromo() {
  return (
    <section className="container mx-auto px-3 py-12 sm:px-4">
      <Link
        to="/shop"
        className="block relative rounded-3xl overflow-hidden shadow-card hover:shadow-float transition-all hover:scale-[1.01] duration-300 w-full"
      >
        <img
          src={banner3}
          alt="Get the Freshly App"
          className="w-full h-auto object-cover"
        />
      </Link>
    </section>
  );
}
