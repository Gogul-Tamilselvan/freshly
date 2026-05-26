import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/products";
import { Filter, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Groceries — Freshly Market" },
      { name: "description", content: "Browse our full catalog of fresh produce, dairy, snacks, and pantry staples." },
      { property: "og:title", content: "Shop — Freshly Market" },
      { property: "og:description", content: "Browse our full catalog of fresh groceries." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Home / Shop</p>
            <h1 className="text-3xl md:text-4xl font-extrabold">All Products</h1>
            <p className="text-sm text-muted-foreground mt-1">{products.length} fresh items available</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-card border rounded-full text-sm font-semibold">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
        </div>

        <div className="grid md:grid-cols-[260px_1fr] gap-6">
          <aside className="hidden md:block bg-card rounded-3xl border p-6 h-fit sticky top-44 space-y-6">
            <FilterGroup title="Category" items={["Vegetables", "Fruits", "Dairy", "Snacks", "Beverages", "Bakery"]} />
            <FilterGroup title="Price Range" items={["Under $5", "$5 - $10", "$10 - $25", "Over $25"]} />
            <FilterGroup title="Rating" items={["★★★★★", "★★★★+", "★★★+"]} />
          </aside>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {[...products, ...products].map((p, i) => <ProductCard key={`${p.id}-${i}`} product={p} />)}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

function FilterGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-bold text-sm mb-3 flex items-center gap-2"><Filter className="h-3.5 w-3.5" />{title}</h3>
      <div className="space-y-2">
        {items.map((i) => (
          <label key={i} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary">
            <input type="checkbox" className="accent-primary h-4 w-4" />
            {i}
          </label>
        ))}
      </div>
    </div>
  );
}
