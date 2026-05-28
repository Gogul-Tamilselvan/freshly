import { Heart, Repeat2, Eye, ShoppingBag, Star, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart, useWishlist, useCompare } from "@/lib/store";
import { Link } from "@tanstack/react-router";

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
  const { addItem } = useCart();
  const { toggle: toggleWish, has: hasWish } = useWishlist();
  const { toggle: toggleCompare, has: hasCompare } = useCompare();

  const wished = hasWish(product.id);
  const compared = hasCompare(product.id);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  const handleAddToCart = () => {
    addItem(product, qty);
    toast.success(`${qty}× ${product.name} added to cart`);
  };

  const handleWishlist = () => {
    toggleWish(product);
    toast(wished ? "Removed from wishlist" : "Added to wishlist", {
      icon: wished ? "💔" : "❤️",
    });
  };

  const handleCompare = () => {
    toggleCompare(product);
    toast(compared ? "Removed from compare" : "Added to compare", {
      icon: "⚖️",
    });
  };

  return (
    <div className="group relative bg-card rounded-2xl sm:rounded-3xl border border-border/60 p-2.5 sm:p-3 hover:shadow-float hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 sm:top-4 sm:left-4">
        {product.badge && <Badge {...product.badge} />}
        {discount > 0 && (
          <span className="px-2 py-0.5 bg-destructive text-destructive-foreground text-[10px] font-bold rounded">
            -{discount}%
          </span>
        )}
      </div>

      {/* Floating actions */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 opacity-100 sm:top-4 sm:right-4 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 translate-x-0 sm:translate-x-2 sm:group-hover:translate-x-0">
        <ActionBtn
          icon={
            <Heart className={`h-3.5 w-3.5 ${wished ? "fill-destructive text-destructive" : ""}`} />
          }
          onClick={handleWishlist}
        />
        <ActionBtn
          icon={<Repeat2 className={`h-3.5 w-3.5 ${compared ? "text-primary" : ""}`} />}
          onClick={handleCompare}
        />
        <Link to="/product/$id" params={{ id: product.id }}>
          <ActionBtn icon={<Eye className="h-3.5 w-3.5" />} />
        </Link>
      </div>

      {/* Image */}
      <Link to="/product/$id" params={{ id: product.id }}>
        <div className="relative aspect-square bg-muted/40 rounded-xl sm:rounded-2xl overflow-hidden mb-3">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      </Link>

      <div className="px-1">
        <p className="text-[10px] font-semibold text-primary uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <Link to="/product/$id" params={{ id: product.id }}>
          <h3 className="font-semibold text-xs leading-snug line-clamp-2 min-h-[2.25rem] sm:text-sm sm:min-h-[2.5rem] hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mt-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${i < Math.round(product.rating) ? "fill-secondary text-secondary" : "text-muted"}`}
              />
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground">({product.reviews})</span>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 mt-2">
          <span className="text-base font-extrabold text-primary sm:text-lg">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 mt-1">
          <span
            className={`h-1.5 w-1.5 rounded-full ${product.stock === "in" ? "bg-success" : product.stock === "low" ? "bg-warning" : "bg-destructive"}`}
          />
          <span className="text-[10px] text-muted-foreground">
            {product.stock === "in"
              ? "In stock"
              : product.stock === "low"
                ? "Only few left"
                : "Out of stock"}
          </span>
        </div>

        <div className="flex flex-col gap-2 mt-3 min-[420px]:flex-row min-[420px]:items-center">
          <div className="flex w-fit items-center bg-muted rounded-full">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="p-1.5 hover:text-primary"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="text-xs font-bold w-5 text-center">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="p-1.5 hover:text-primary">
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === "out"}
            className="w-full min-[420px]:flex-1 flex items-center justify-center gap-1.5 gradient-primary text-primary-foreground rounded-full py-2 text-xs font-semibold shadow-soft hover:shadow-glow transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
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
    <button
      onClick={onClick}
      className="h-7 w-7 rounded-full bg-background shadow-card hover:gradient-primary hover:text-primary-foreground flex items-center justify-center transition-all sm:h-8 sm:w-8"
    >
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
  return (
    <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${styles[tone]}`}>{label}</span>
  );
}
