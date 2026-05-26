import { Heart, Repeat2, Eye, ShoppingBag, Star, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: { label: string; tone: "sale" | "new" | "hot" | "organic" };
  stock: "in" | "low" | "out";
};

export function ProductCard({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [wished, setWished] = useState(false);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <div className="group relative bg-card rounded-3xl border border-border/60 p-3 hover:shadow-float hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
        {product.badge && <Badge {...product.badge} />}
        {discount > 0 && (
          <span className="px-2 py-0.5 bg-destructive text-destructive-foreground text-[10px] font-bold rounded">-{discount}%</span>
        )}
      </div>

      {/* Floating actions */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
        <ActionBtn icon={<Heart className={`h-3.5 w-3.5 ${wished ? "fill-destructive text-destructive" : ""}`} />} onClick={() => setWished(!wished)} />
        <ActionBtn icon={<Repeat2 className="h-3.5 w-3.5" />} />
        <ActionBtn icon={<Eye className="h-3.5 w-3.5" />} />
      </div>

      {/* Image */}
      <div className="relative aspect-square bg-muted/40 rounded-2xl overflow-hidden mb-3">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="px-1">
        <p className="text-[10px] font-semibold text-primary uppercase tracking-wider mb-1">{product.category}</p>
        <h3 className="font-semibold text-sm leading-snug line-clamp-2 min-h-[2.5rem]">{product.name}</h3>

        <div className="flex items-center gap-1 mt-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < Math.round(product.rating) ? "fill-secondary text-secondary" : "text-muted"}`} />
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground">({product.reviews})</span>
        </div>

        <div className="flex items-baseline gap-1.5 mt-2">
          <span className="text-lg font-extrabold text-primary">${product.price.toFixed(2)}</span>
          {product.oldPrice && <span className="text-xs text-muted-foreground line-through">${product.oldPrice.toFixed(2)}</span>}
        </div>

        <div className="flex items-center gap-1.5 mt-1">
          <span className={`h-1.5 w-1.5 rounded-full ${product.stock === "in" ? "bg-success" : product.stock === "low" ? "bg-warning" : "bg-destructive"}`} />
          <span className="text-[10px] text-muted-foreground">
            {product.stock === "in" ? "In stock" : product.stock === "low" ? "Only few left" : "Out of stock"}
          </span>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <div className="flex items-center bg-muted rounded-full">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-1.5 hover:text-primary"><Minus className="h-3 w-3" /></button>
            <span className="text-xs font-bold w-5 text-center">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="p-1.5 hover:text-primary"><Plus className="h-3 w-3" /></button>
          </div>
          <button
            onClick={() => toast.success(`${qty}× ${product.name} added to cart`)}
            className="flex-1 flex items-center justify-center gap-1.5 gradient-primary text-primary-foreground rounded-full py-2 text-xs font-semibold shadow-soft hover:shadow-glow transition-shadow"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}

function ActionBtn({ icon, onClick }: { icon: React.ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="h-8 w-8 rounded-full bg-background shadow-card hover:gradient-primary hover:text-primary-foreground flex items-center justify-center transition-all">
      {icon}
    </button>
  );
}

function Badge({ label, tone }: { label: string; tone: string }) {
  const styles: Record<string, string> = {
    sale: "bg-destructive text-destructive-foreground",
    new: "bg-accent text-accent-foreground",
    hot: "bg-secondary text-secondary-foreground",
    organic: "gradient-primary text-primary-foreground",
  };
  return <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${styles[tone]}`}>{label}</span>;
}
