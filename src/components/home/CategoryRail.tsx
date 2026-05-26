import { Apple, Carrot, Beef, Fish, Milk, Cookie, Croissant, CupSoda, Dog, Sparkles } from "lucide-react";

const cats = [
  { icon: Carrot, label: "Vegetables", count: 124, tone: "from-promo-mint to-background" },
  { icon: Apple, label: "Fresh Fruits", count: 87, tone: "from-promo-pink to-background" },
  { icon: CupSoda, label: "Beverages", count: 64, tone: "from-promo-blue to-background" },
  { icon: Beef, label: "Meat", count: 42, tone: "from-promo-orange to-background" },
  { icon: Fish, label: "Fish & Seafood", count: 38, tone: "from-promo-blue to-background" },
  { icon: Milk, label: "Dairy", count: 56, tone: "from-promo-yellow to-background" },
  { icon: Cookie, label: "Snacks", count: 112, tone: "from-promo-orange to-background" },
  { icon: Croissant, label: "Bakery", count: 49, tone: "from-promo-yellow to-background" },
  { icon: Dog, label: "Pet Foods", count: 31, tone: "from-promo-purple to-background" },
  { icon: Sparkles, label: "Household", count: 78, tone: "from-promo-purple to-background" },
];

export function CategoryRail() {
  return (
    <section className="container mx-auto px-4 py-6">
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4">
        {cats.map((c) => {
          const Icon = c.icon;
          return (
            <button key={c.label} className="group shrink-0 flex flex-col items-center gap-2 min-w-[88px]">
              <div className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${c.tone} flex items-center justify-center group-hover:shadow-card transition-all group-hover:-translate-y-1 border border-border/40`}>
                <Icon className="h-8 w-8 text-foreground" strokeWidth={1.5} />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold">{c.label}</p>
                <p className="text-[10px] text-muted-foreground">{c.count} items</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
