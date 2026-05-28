import {
  Apple,
  Carrot,
  Beef,
  Fish,
  Milk,
  Cookie,
  Croissant,
  CupSoda,
  Dog,
  Sparkles,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

const cats = [
  { icon: Carrot, label: "Vegetables", count: 124, tone: "from-promo-mint to-background", shopCat: "Vegetables" },
  { icon: Apple, label: "Fresh Fruits", count: 87, tone: "from-promo-pink to-background", shopCat: "Fruits" },
  { icon: CupSoda, label: "Beverages", count: 64, tone: "from-promo-blue to-background", shopCat: "Beverages" },
  { icon: Beef, label: "Meat", count: 42, tone: "from-promo-orange to-background", shopCat: "Meat" },
  { icon: Fish, label: "Fish & Seafood", count: 38, tone: "from-promo-blue to-background", shopCat: "Fish" },
  { icon: Milk, label: "Dairy", count: 56, tone: "from-promo-yellow to-background", shopCat: "Dairy" },
  { icon: Cookie, label: "Snacks", count: 112, tone: "from-promo-orange to-background", shopCat: "Snacks" },
  { icon: Croissant, label: "Bakery", count: 49, tone: "from-promo-yellow to-background", shopCat: "Bakery" },
  { icon: Dog, label: "Pet Foods", count: 31, tone: "from-promo-purple to-background", shopCat: "Pet" },
  { icon: Sparkles, label: "Household", count: 78, tone: "from-promo-purple to-background", shopCat: "Household" },
];

export function CategoryRail() {
  return (
    <section className="container mx-auto px-3 py-6 sm:px-4">
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-3 px-3 sm:-mx-4 sm:px-4 w-full justify-start lg:justify-between">
        {cats.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              to="/shop"
              search={{ category: c.shopCat }}
              className="group shrink-0 flex flex-col items-center gap-2 min-w-[88px]"
            >
              <div
                className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${c.tone} flex items-center justify-center group-hover:shadow-card transition-all group-hover:-translate-y-1 border border-border/40`}
              >
                <Icon className="h-8 w-8 text-foreground" strokeWidth={1.5} />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold">{c.label}</p>
                <p className="text-[10px] text-muted-foreground">{c.count} items</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
