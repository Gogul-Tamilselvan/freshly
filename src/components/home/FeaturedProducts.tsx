import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/products";
import { useState } from "react";

const filters = ["All", "Vegetables", "Fruits", "Beverages", "Meat", "Fish", "Dairy", "Snacks", "Bakery", "Pet", "Household"];

export function FeaturedProducts() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section className="container mx-auto px-3 py-10 sm:px-4">
      <div className="flex flex-col items-start justify-between gap-4 mb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
            Today's pick
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">Featured Products</h2>
        </div>
        <div className="flex w-full gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:w-auto">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                active === f
                  ? "gradient-primary text-primary-foreground shadow-soft"
                  : "bg-muted hover:bg-muted/70"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
