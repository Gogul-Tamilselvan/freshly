import { Link, useNavigate } from "@tanstack/react-router";
import {
  Search,
  Heart,
  Repeat2,
  ShoppingBag,
  User,
  Menu,
  Leaf,
  BadgePercent,
  Headphones,
  X,
  LogOut,
  LogIn,
} from "lucide-react";
import { useState, useRef } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart, useWishlist, useCompare, useAuth } from "@/lib/store";
import { products } from "@/lib/products";
import { toast } from "sonner";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/vendors", label: "Vendors" },
  { to: "/deals", label: "Deals" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocus, setSearchFocus] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const { user, isLoggedIn, logout } = useAuth();

  const searchResults = searchQuery.trim().length > 0
    ? products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const suggestions = ["Organic apples", "Almond milk", "Avocado", "Sourdough bread", "Free-range eggs"];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate({ to: "/shop", search: q ? { q } : {} });
    setSearchFocus(false);
    setSearchQuery("");
  };

  const handleSuggestion = (s: string) => {
    navigate({ to: "/shop", search: { q: s } });
    setSearchFocus(false);
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border/60">
      {/* Main bar */}
      <div className="container mx-auto px-3 py-3 sm:px-4 md:py-3.5 flex items-center gap-2 md:gap-5">
        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger
            className="md:hidden p-2 -ml-1 rounded-lg hover:bg-muted"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Logo />
            </Link>
            <nav className="flex flex-col gap-1">
              {navItems.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className="px-3 py-2.5 rounded-lg hover:bg-muted text-sm font-medium"
                  activeProps={{ className: "bg-primary/10 text-primary" }}
                >
                  {n.label}
                </Link>
              ))}
              <Link
                to="/wishlist"
                className="px-3 py-2.5 rounded-lg hover:bg-muted text-sm font-medium"
              >
                Wishlist
              </Link>
              {isLoggedIn ? (
                <>
                  <Link
                    to="/account"
                    className="px-3 py-2.5 rounded-lg hover:bg-muted text-sm font-medium"
                  >
                    My Account ({user?.name.split(" ")[0]})
                  </Link>
                  <button
                    onClick={() => { logout(); toast("Signed out"); }}
                    className="px-3 py-2.5 rounded-lg hover:bg-destructive/10 text-destructive text-sm font-medium text-left"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-3 py-2.5 rounded-lg hover:bg-muted text-sm font-medium"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="px-3 py-2.5 rounded-lg hover:bg-muted text-sm font-medium"
                  >
                    Create Account
                  </Link>
                </>
              )}
            </nav>
          </SheetContent>
        </Sheet>

        <Link to="/" className="flex items-center shrink-0">
          <Logo />
        </Link>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex-1 hidden md:block max-w-3xl mx-auto relative">
          <div
            className={`flex items-center bg-muted rounded-full overflow-hidden border ${searchFocus ? "border-primary shadow-glow" : "border-transparent"} transition-all`}
          >
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fresh produce, snacks, dairy…"
              className="flex-1 bg-transparent px-4 py-3 text-sm focus:outline-none placeholder:text-muted-foreground"
              onFocus={() => setSearchFocus(true)}
              onBlur={() => setTimeout(() => setSearchFocus(false), 200)}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="p-2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              className="m-1 px-5 py-2.5 gradient-primary text-primary-foreground rounded-full font-semibold text-sm flex items-center gap-1.5 shadow-soft hover:shadow-glow transition-shadow"
            >
              <Search className="h-4 w-4" /> Search
            </button>
          </div>
          {searchFocus && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-card rounded-2xl shadow-float p-3 z-50 border">
              {searchResults.length > 0 ? (
                <>
                  <p className="text-xs font-semibold text-muted-foreground px-2 pb-2">
                    Products
                  </p>
                  {searchResults.map((p) => (
                    <Link
                      key={p.id}
                      to="/product/$id"
                      params={{ id: p.id }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted text-sm flex items-center gap-3"
                    >
                      <img src={p.image} alt={p.name} className="h-8 w-8 rounded-lg object-cover" />
                      <div>
                        <p className="font-medium text-sm">{p.name}</p>
                        <p className="text-xs text-muted-foreground">₹{p.price}</p>
                      </div>
                    </Link>
                  ))}
                </>
              ) : (
                <>
                  <p className="text-xs font-semibold text-muted-foreground px-2 pb-2">
                    Popular searches
                  </p>
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onMouseDown={() => handleSuggestion(s)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted text-sm flex items-center gap-2"
                    >
                      <Search className="h-3.5 w-3.5 text-muted-foreground" />
                      {s}
                    </button>
                  ))}
                </>
              )}
            </div>
          )}
        </form>

        {/* Icons */}
        <div className="flex items-center gap-0.5 sm:gap-1 md:gap-2 ml-auto">
          {isLoggedIn ? (
            <Link to="/account" className="hidden min-[380px]:flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-muted transition-colors">
              <div className="h-7 w-7 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-xs shrink-0">
                {user!.name.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:block text-xs font-semibold max-w-[80px] truncate">
                {user!.name.split(" ")[0]}
              </span>
            </Link>
          ) : (
            <Link to="/login" className="hidden min-[380px]:flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-muted transition-colors text-sm font-semibold">
              <LogIn className="h-4 w-4" />
              <span className="hidden sm:block">Sign In</span>
            </Link>
          )}
          <Link to="/wishlist">
            <WishlistButton />
          </Link>
          <CompareButton />
          <CartButton />
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-3 pb-3 sm:px-4">
        <form onSubmit={handleSearch}>
          <div className="flex items-center bg-muted rounded-full px-4 py-2.5 gap-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search groceries…"
              className="bg-transparent text-sm flex-1 focus:outline-none"
            />
            {searchQuery && (
              <button type="submit" className="text-primary text-xs font-semibold">
                Go
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Mega nav */}
      <div className="hidden md:block border-t border-border/60 bg-background">
        <div className="container mx-auto px-4 flex items-center gap-1">
          <nav className="flex items-center gap-1">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="px-4 py-3 text-sm font-medium hover:text-primary transition-colors relative"
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3 py-2">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-accent/15 text-accent rounded-full text-xs font-semibold">
              <BadgePercent className="h-3.5 w-3.5" /> Weekly Discount 40% OFF
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full">
              <div className="h-7 w-7 rounded-full gradient-primary flex items-center justify-center text-primary-foreground">
                <Headphones className="h-3.5 w-3.5" />
              </div>
              <div className="leading-tight">
                <p className="text-[10px] text-muted-foreground">Hotline 24/7</p>
                <p className="text-xs font-bold">+91 94876 12345</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-9 w-9 shrink-0 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
        <Leaf className="h-5 w-5 text-primary-foreground" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight sm:text-xl">Freshly</span>
        <span className="hidden text-[10px] text-muted-foreground font-medium min-[360px]:block">
          organic · market
        </span>
      </div>
    </div>
  );
}

function WishlistButton() {
  const { count } = useWishlist();
  return (
    <button
      aria-label="Wishlist"
      className="relative p-2 rounded-full hover:bg-muted transition-colors sm:p-2.5"
    >
      <Heart className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
}

function CompareButton() {
  const { count } = useCompare();
  return (
    <button
      aria-label="Compare"
      className="relative p-2 rounded-full hover:bg-muted transition-colors sm:p-2.5 hidden md:block"
    >
      <Repeat2 className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
}

function CartButton() {
  const { count, total, openCart } = useCart();
  return (
    <button
      onClick={openCart}
      className="ml-0.5 flex items-center gap-2.5 gradient-primary text-primary-foreground p-2 rounded-full shadow-soft hover:shadow-glow transition-shadow sm:ml-1 sm:pl-2.5 sm:pr-4 sm:py-2"
    >
      <div className="relative bg-background/20 rounded-full p-1.5">
        <ShoppingBag className="h-4 w-4" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">
            {count}
          </span>
        )}
      </div>
      <div className="hidden sm:flex flex-col items-start leading-none">
        <span className="text-[10px] opacity-80">Cart</span>
        <span className="text-sm font-bold">
          {count > 0 ? `₹${total.toLocaleString("en-IN")}` : "Empty"}
        </span>
      </div>
    </button>
  );
}
