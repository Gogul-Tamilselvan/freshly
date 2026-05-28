import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useWishlist, useCart } from "@/lib/store";
import { ProductCard } from "@/components/product/ProductCard";
import { Heart, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "My Wishlist — Freshly Market" },
      { name: "description", content: "Your saved items on Freshly Market." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { items, toggle } = useWishlist();
  const { addItem } = useCart();

  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-10 sm:px-4">
        <p className="text-xs text-muted-foreground mb-1">Home / Wishlist</p>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">My Wishlist</h1>
            <p className="text-muted-foreground mt-1">{items.length} saved item{items.length !== 1 ? "s" : ""}</p>
          </div>
          {items.length > 0 && (
            <button
              onClick={() => {
                items.forEach((p) => addItem(p, 1));
                toast.success("All wishlist items added to cart");
              }}
              className="flex items-center gap-2 gradient-primary text-primary-foreground px-5 py-2.5 rounded-full font-semibold text-sm shadow-soft hover:shadow-glow transition-shadow"
            >
              <ShoppingBag className="h-4 w-4" /> Add All to Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
            <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
              <Heart className="h-10 w-10 text-muted-foreground" />
            </div>
            <div>
              <p className="font-bold text-xl">Your wishlist is empty</p>
              <p className="text-muted-foreground mt-1">Save items you love to find them later</p>
            </div>
            <Link
              to="/shop"
              className="gradient-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold text-sm"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
