import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/products";
import { TrendingUp } from "lucide-react";

export function TrendingSlider() {
  return (
    <section className="container mx-auto px-3 py-10 sm:px-4">
      <div className="flex items-end justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
            <TrendingUp className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <p className="text-xs font-bold text-primary uppercase tracking-wider">This week</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">Trending Products</h2>
          </div>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 snap-x snap-mandatory">
        {[...products].reverse().map((p) => (
          <div
            key={p.id}
            className="snap-start shrink-0 w-[78vw] min-[420px]:w-[210px] md:w-[240px]"
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
