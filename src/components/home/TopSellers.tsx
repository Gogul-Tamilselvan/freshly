import { Star, Store } from "lucide-react";

const sellers = [
  { name: "Eleanor Pena", shop: "Green Garden Co.", rating: 4.9, products: 156, color: "bg-promo-mint" },
  { name: "Dianne Russell", shop: "Organic Valley", rating: 4.8, products: 98, color: "bg-promo-yellow", featured: true },
  { name: "Michael Richard", shop: "Fresh Picks", rating: 4.7, products: 132, color: "bg-promo-purple" },
  { name: "Marvin McKinney", shop: "Farm Direct", rating: 4.9, products: 87, color: "bg-promo-pink" },
  { name: "Annette Black", shop: "Pure Organic", rating: 4.8, products: 124, color: "bg-promo-blue" },
];

export function TopSellers() {
  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Trusted vendors</p>
          <h2 className="text-3xl md:text-4xl font-extrabold">Top Sellers</h2>
        </div>
        <button className="text-sm font-semibold text-primary hover:underline">View all →</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {sellers.map((s) => (
          <div key={s.name} className={`${s.color} rounded-2xl p-4 hover:shadow-card transition-all relative`}>
            {s.featured && <span className="absolute top-3 right-3 px-2 py-0.5 bg-foreground text-background text-[9px] font-bold rounded">FEATURED</span>}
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
