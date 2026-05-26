import { Link } from "@tanstack/react-router";
import { Home, LayoutGrid, Search, Heart, ShoppingBag } from "lucide-react";

type Item = { to: "/" | "/categories" | "/shop"; label: string; icon: typeof Home; primary?: boolean; badge?: number };

const items: Item[] = [
  { to: "/", label: "Home", icon: Home },
  { to: "/categories", label: "Categories", icon: LayoutGrid },
  { to: "/shop", label: "Search", icon: Search, primary: true },
  { to: "/shop", label: "Wishlist", icon: Heart },
  { to: "/shop", label: "Cart", icon: ShoppingBag, badge: 5 },
];

export function MobileBottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-t border-border shadow-float">
      <div className="grid grid-cols-5 h-16 px-2">
        {items.map((it) => {
          const Icon = it.icon;
          if (it.primary) {
            return (
              <Link key={it.label} to={it.to} className="relative flex items-center justify-center">
                <div className="absolute -top-5 h-14 w-14 rounded-full gradient-primary text-primary-foreground flex items-center justify-center shadow-glow border-4 border-background">
                  <Icon className="h-6 w-6" />
                </div>
              </Link>
            );
          }
          return (
            <Link key={it.label} to={it.to} className="flex flex-col items-center justify-center gap-0.5 text-muted-foreground" activeProps={{ className: "text-primary" }} activeOptions={{ exact: it.to === "/" }}>
              <div className="relative">
                <Icon className="h-5 w-5" />
                {it.badge && (
                  <span className="absolute -top-1.5 -right-2 h-4 min-w-4 px-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">{it.badge}</span>
                )}
              </div>
              <span className="text-[10px] font-medium">{it.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
