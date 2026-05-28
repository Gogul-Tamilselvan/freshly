import { Truck, Leaf, ShieldCheck, BadgePercent, RotateCcw, Headphones } from "lucide-react";

const features = [
  { icon: Truck, title: "Fast Delivery", desc: "In under 90 minutes", tone: "bg-promo-mint" },
  { icon: Leaf, title: "Fresh Products", desc: "100% organic guarantee", tone: "bg-promo-yellow" },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "256-bit encryption",
    tone: "bg-promo-blue",
  },
  {
    icon: BadgePercent,
    title: "Daily Discounts",
    desc: "Save up to 50% off",
    tone: "bg-promo-pink",
  },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day money back", tone: "bg-promo-orange" },
  { icon: Headphones, title: "24/7 Support", desc: "Always here to help", tone: "bg-promo-purple" },
];

export function WhyShop() {
  return (
    <section className="container mx-auto px-3 py-10 sm:px-4">
      <div className="text-center mb-8">
        <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Why Freshly</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">
          Built for the way you shop
        </h2>
      </div>
      <div className="grid grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className={`${f.tone} rounded-2xl p-5 text-center hover:shadow-card transition-all hover:-translate-y-1`}
            >
              <div className="h-12 w-12 mx-auto rounded-xl bg-background/80 flex items-center justify-center mb-3">
                <Icon className="h-6 w-6 text-foreground" strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-sm">{f.title}</h4>
              <p className="text-[11px] opacity-70 mt-1">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
