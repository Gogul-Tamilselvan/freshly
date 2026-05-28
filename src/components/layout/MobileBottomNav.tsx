import { Link } from "@tanstack/react-router";
import { Home, LayoutGrid, Search, Heart, ShoppingBag } from "lucide-react";
import { useCart, useWishlist } from "@/lib/store";

export function MobileBottomNav() {
  const { count: cartCount, openCart } = useCart();
  const { count: wishCount } = useWishlist();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-t border-border shadow-float">
      <div className="grid grid-cols-5 h-16 px-2">
        <Link
          to="/"
          className="flex flex-col items-center justify-center gap-0.5 text-muted-foreground"
          activeProps={{ className: "text-primary" }}
          activeOptions={{ exact: true }}
        >
          <Home className="h-5 w-5" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>

        <Link
          to="/categories"
          className="flex flex-col items-center justify-center gap-0.5 text-muted-foreground"
          activeProps={{ className: "text-primary" }}
        >
          <LayoutGrid className="h-5 w-5" />
          <span className="text-[10px] font-medium">Categories</span>
        </Link>

        {/* Center search button */}
        <Link to="/shop" className="relative flex items-center justify-center">
          <div className="absolute -top-5 h-14 w-14 rounded-full gradient-primary text-primary-foreground flex items-center justify-center shadow-glow border-4 border-background">
            <Search className="h-6 w-6" />
          </div>
        </Link>

        <Link
          to="/wishlist"
          className="flex flex-col items-center justify-center gap-0.5 text-muted-foreground"
          activeProps={{ className: "text-primary" }}
        >
          <div className="relative">
            <Heart className="h-5 w-5" />
            {wishCount > 0 && (
              <span className="absolute -top-1.5 -right-2 h-4 min-w-4 px-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">
                {wishCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">Wishlist</span>
        </Link>

        <button
          onClick={openCart}
          className="flex flex-col items-center justify-center gap-0.5 text-muted-foreground"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 h-4 min-w-4 px-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">Cart</span>
        </button>
      </div>
    </nav>
  );
}
