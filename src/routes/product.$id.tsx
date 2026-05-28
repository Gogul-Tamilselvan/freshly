import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { products } from "@/lib/products";
import type { Product } from "@/components/product/ProductCard";
import { useCart, useWishlist, useCompare } from "@/lib/store";
import { useState } from "react";
import { toast } from "sonner";
import {
  Star,
  Heart,
  Repeat2,
  ShoppingBag,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  Package,
} from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";

export const Route = createFileRoute("/product/$id")({
  head: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    return {
      meta: [
        { title: product ? `${product.name} — Freshly Market` : "Product — Freshly Market" },
        { name: "description", content: product?.name ?? "Product details" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { id } = useParams({ from: "/product/$id" });
  const product = products.find((p) => p.id === id) as Product | undefined;
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const { toggle: toggleWish, has: hasWish } = useWishlist();
  const { toggle: toggleCompare, has: hasCompare } = useCompare();

  if (!product) {
    return (
      <SiteLayout>
        <div className="container mx-auto px-3 py-20 sm:px-4 text-center">
          <h1 className="text-2xl font-extrabold mb-3">Product not found</h1>
          <Link to="/shop" className="gradient-primary text-primary-foreground px-6 py-3 rounded-full font-bold inline-block">
            Back to Shop
          </Link>
        </div>
      </SiteLayout>
    );
  }

  const wished = hasWish(product.id);
  const compared = hasCompare(product.id);
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id);

  const handleAddToCart = () => {
    addItem(product, qty);
    toast.success(`${qty}× ${product.name} added to cart`);
  };

  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-8 sm:px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/shop" className="hover:text-primary">Shop</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/categories" className="hover:text-primary">{product.category}</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="space-y-3">
            <div className="aspect-square bg-muted/40 rounded-3xl overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnail row (same image repeated for MVP) */}
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-16 w-16 rounded-xl overflow-hidden border-2 cursor-pointer ${i === 1 ? "border-primary" : "border-transparent"}`}
                >
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              {product.badge && (
                <BadgeChip label={product.badge.label} tone={product.badge.tone} />
              )}
              {discount > 0 && (
                <span className="px-2.5 py-1 bg-destructive text-destructive-foreground text-xs font-bold rounded-full">
                  -{discount}% OFF
                </span>
              )}
              <span
                className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                  product.stock === "in"
                    ? "bg-success/20 text-success"
                    : product.stock === "low"
                      ? "bg-warning/20 text-warning"
                      : "bg-destructive/20 text-destructive"
                }`}
              >
                {product.stock === "in"
                  ? "In Stock"
                  : product.stock === "low"
                    ? "Only Few Left"
                    : "Out of Stock"}
              </span>
            </div>

            <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
              {product.category}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-secondary text-secondary" : "text-muted"}`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-extrabold text-primary">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.oldPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  ₹{product.oldPrice.toLocaleString("en-IN")}
                </span>
              )}
              {discount > 0 && (
                <span className="text-sm font-semibold text-success">
                  You save ₹{(product.oldPrice! - product.price).toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Premium quality {product.name.toLowerCase()} sourced directly from trusted local
              farms. Fresh, organic, and delivered to your door within 90 minutes of ordering.
              No preservatives, no artificial additives — just pure goodness.
            </p>

            {/* Qty + Add to cart */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="flex items-center bg-muted rounded-full px-1">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="p-2.5 hover:text-primary"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-bold w-8 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-2.5 hover:text-primary">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={product.stock === "out"}
                className="flex-1 flex items-center justify-center gap-2 gradient-primary text-primary-foreground rounded-full py-3 font-bold shadow-soft hover:shadow-glow transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="h-5 w-5" /> Add to Cart
              </button>
            </div>

            {/* Wishlist + Compare */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => {
                  toggleWish(product);
                  toast(wished ? "Removed from wishlist" : "Added to wishlist", { icon: wished ? "💔" : "❤️" });
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-semibold transition-all ${wished ? "border-destructive text-destructive bg-destructive/10" : "hover:border-primary hover:text-primary"}`}
              >
                <Heart className={`h-4 w-4 ${wished ? "fill-destructive" : ""}`} />
                {wished ? "Wishlisted" : "Add to Wishlist"}
              </button>
              <button
                onClick={() => {
                  toggleCompare(product);
                  toast(compared ? "Removed from compare" : "Added to compare", { icon: "⚖️" });
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-semibold transition-all ${compared ? "border-primary text-primary bg-primary/10" : "hover:border-primary hover:text-primary"}`}
              >
                <Repeat2 className="h-4 w-4" />
                {compared ? "Comparing" : "Compare"}
              </button>
            </div>

            {/* Delivery info */}
            <div className="bg-muted/50 rounded-2xl p-4 space-y-3">
              {[
                { icon: Truck, label: "Free delivery on orders above ₹499" },
                { icon: ShieldCheck, label: "100% organic & quality guaranteed" },
                { icon: RotateCcw, label: "Easy returns within 24 hours" },
                { icon: Package, label: "Delivered in 90 minutes" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-sm">
                  <Icon className="h-4 w-4 text-primary shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-extrabold mb-6">More from {product.category}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </SiteLayout>
  );
}

function BadgeChip({ label, tone }: { label: string; tone: string }) {
  const styles: Record<string, string> = {
    sale: "bg-destructive text-destructive-foreground",
    new: "bg-accent text-accent-foreground",
    hot: "bg-secondary text-secondary-foreground",
    organic: "gradient-primary text-primary-foreground",
  };
  return (
    <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${styles[tone] ?? ""}`}>
      {label}
    </span>
  );
}
