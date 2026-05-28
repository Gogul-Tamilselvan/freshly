import { Star, Store } from "lucide-react";

const sellers = [
  {
    name: "Kavitha Rajan",
    shop: "Pasumai Kadai",
    rating: 4.9,
    products: 156,
    color: "bg-promo-mint",
  },
  {
    name: "Murugesan Pillai",
    shop: "Nattu Marundhu",
    rating: 4.8,
    products: 98,
    color: "bg-promo-yellow",
    featured: true,
  },
  {
    name: "Selvi Arumugam",
    shop: "Semmai Vivasayam",
    rating: 4.7,
    products: 132,
    color: "bg-promo-purple",
  },
  {
    name: "Annamalai Gounder",
    shop: "Naadu Unavagam",
    rating: 4.9,
    products: 87,
    color: "bg-promo-pink",
  },
  {
    name: "Meenakshi Sundaram",
    shop: "Thaazhai Organics",
    rating: 4.8,
    products: 124,
    color: "bg-promo-blue",
  },
];

export function TopSellers() {
  return (
    <section className="container mx-auto px-3 py-10 sm:px-4">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
            Trusted vendors
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">Top Sellers</h2>
        </div>
        <button className="shrink-0 text-sm font-semibold text-primary hover:underline">
          View all →
        </button>
      </div>
      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {sellers.map((s) => (
          <div
            key={s.name}
            className={`${s.color} rounded-2xl p-4 hover:shadow-card transition-all relative`}
          >
            {s.featured && (
              <span className="absolute top-3 right-3 px-2 py-0.5 bg-foreground text-background text-[9px] font-bold rounded">
                FEATURED
              </span>
            )}
            <div className="h-14 w-14 rounded-full bg-background flex items-center justify-center mb-3">
              <Store className="h-6 w-6 text-primary" />
            </div>
            <h4 className="font-bold text-sm">{s.name}</h4>
            <p className="text-xs opacity-70">{s.shop}</p>
            <div className="flex items-center gap-1 mt-2">
              <Star className="h-3 w-3 fill-secondary text-secondary" />
              <span className="text-xs font-bold">{s.rating}</span>
              <span className="text-[10px] opacity-60">· {s.products} items</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
