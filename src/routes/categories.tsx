import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Apple, Carrot, Beef, Fish, Milk, Cookie, Croissant, CupSoda, Dog, Sparkles } from "lucide-react";

const cats = [
  { icon: Carrot, label: "Vegetables", count: 124, tone: "gradient-mint" },
  { icon: Apple, label: "Fresh Fruits", count: 87, tone: "bg-promo-pink" },
  { icon: CupSoda, label: "Beverages", count: 64, tone: "bg-promo-blue" },
  { icon: Beef, label: "Meat", count: 42, tone: "bg-promo-orange" },
  { icon: Fish, label: "Fish & Seafood", count: 38, tone: "bg-promo-blue" },
  { icon: Milk, label: "Dairy", count: 56, tone: "bg-promo-yellow" },
  { icon: Cookie, label: "Snacks", count: 112, tone: "bg-promo-orange" },
  { icon: Croissant, label: "Bakery", count: 49, tone: "gradient-orange" },
  { icon: Dog, label: "Pet Foods", count: 31, tone: "bg-promo-purple" },
  { icon: Sparkles, label: "Household", count: 78, tone: "gradient-purple" },
];

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Browse Categories — Freshly Market" },
      { name: "description", content: "Browse all grocery categories from fresh produce to pantry essentials." },
      { property: "og:title", content: "Categories — Freshly Market" },
      { property: "og:description", content: "All grocery categories in one place." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-10">
        <p className="text-xs text-muted-foreground mb-1">Home / Categories</p>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-2">Shop by Category</h1>
        <p className="text-muted-foreground mb-8">Find exactly what you need across our 10 main aisles.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {cats.map((c) => {
            const Icon = c.icon;
            return (
              <Link key={c.label} to="/shop" className={`${c.tone} rounded-3xl p-6 hover:shadow-float transition-all hover:-translate-y-1 group`}>
                <div className="h-16 w-16 rounded-2xl bg-background/80 flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform">
                  <Icon className="h-8 w-8" strokeWidth={1.5} />
                </div>
                <h3 className="font-bold">{c.label}</h3>
                <p className="text-xs opacity-70 mt-1">{c.count} products</p>
              </Link>
            );
          })}
        </div>
      </div>
    </SiteLayout>
  );
}
