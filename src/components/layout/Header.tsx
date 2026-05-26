import { Link } from "@tanstack/react-router";
import { Search, Heart, Repeat2, ShoppingBag, User, Menu, ChevronDown, Leaf, BadgePercent, Headphones } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/vendors", label: "Vendors" },
  { to: "/deals", label: "Deals" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

const suggestions = ["Organic apples", "Almond milk", "Avocado", "Sourdough bread", "Free-range eggs"];

export function Header() {
  const [searchFocus, setSearchFocus] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border/60">
      {/* Main bar */}
      <div className="container mx-auto px-4 py-3.5 flex items-center gap-3 md:gap-5">
        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger className="md:hidden p-2 -ml-2 rounded-lg hover:bg-muted">
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Logo />
            </Link>
            <nav className="flex flex-col gap-1">
              {navItems.map((n) => (
                <Link key={n.to} to={n.to} className="px-3 py-2.5 rounded-lg hover:bg-muted text-sm font-medium" activeProps={{ className: "bg-primary/10 text-primary" }}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <Link to="/" className="flex items-center shrink-0">
          <Logo />
        </Link>

        {/* Search bar */}
        <div className="flex-1 hidden md:block max-w-3xl mx-auto relative">
          <div className={`flex items-center bg-muted rounded-full overflow-hidden border ${searchFocus ? "border-primary shadow-glow" : "border-transparent"} transition-all`}>
            <button className="flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-r border-border/60 hover:bg-background/50">
              All Categories <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
            <input
              type="text"
              placeholder="Search fresh produce, snacks, dairy…"
              className="flex-1 bg-transparent px-4 py-3 text-sm focus:outline-none placeholder:text-muted-foreground"
              onFocus={() => setSearchFocus(true)}
              onBlur={() => setTimeout(() => setSearchFocus(false), 150)}
            />
            <button className="m-1 px-5 py-2.5 gradient-primary text-primary-foreground rounded-full font-semibold text-sm flex items-center gap-1.5 shadow-soft hover:shadow-glow transition-shadow">
              <Search className="h-4 w-4" /> Search
            </button>
          </div>
          {searchFocus && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-card rounded-2xl shadow-float p-3 z-50 border">
              <p className="text-xs font-semibold text-muted-foreground px-2 pb-2">Popular searches</p>
              {suggestions.map((s) => (
                <button key={s} className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted text-sm flex items-center gap-2">
                  <Search className="h-3.5 w-3.5 text-muted-foreground" />{s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-1 md:gap-2 ml-auto">
          <IconButton icon={<User className="h-5 w-5" />} label="Account" />
          <IconButton icon={<Heart className="h-5 w-5" />} label="Wishlist" badge={3} />
          <IconButton icon={<Repeat2 className="h-5 w-5" />} label="Compare" badge={2} hideMobile />
          <CartButton />
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-4 pb-3">
        <div className="flex items-center bg-muted rounded-full px-4 py-2.5 gap-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input placeholder="Search groceries…" className="bg-transparent text-sm flex-1 focus:outline-none" />
        </div>
      </div>

      {/* Mega nav */}
      <div className="hidden md:block border-t border-border/60 bg-background">
        <div className="container mx-auto px-4 flex items-center gap-1">
          <button className="flex items-center gap-2 gradient-primary text-primary-foreground px-5 py-3 text-sm font-semibold -mb-px shadow-soft">
            <Menu className="h-4 w-4" /> Browse Categories <ChevronDown className="h-4 w-4" />
          </button>
          <nav className="flex items-center gap-1 ml-2">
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
                <p className="text-xs font-bold">+1 988-256-666</p>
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
      <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
        <Leaf className="h-5 w-5 text-primary-foreground" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight">Freshly</span>
        <span className="text-[10px] text-muted-foreground font-medium">organic · market</span>
      </div>
    </div>
  );
}

function IconButton({ icon, label, badge, hideMobile }: { icon: React.ReactNode; label: string; badge?: number; hideMobile?: boolean }) {
  return (
    <button aria-label={label} className={`relative p-2.5 rounded-full hover:bg-muted transition-colors ${hideMobile ? "hidden md:block" : ""}`}>
      {icon}
      {badge !== undefined && (
        <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">{badge}</span>
      )}
    </button>
  );
}

function CartButton() {
  return (
    <button className="ml-1 flex items-center gap-2.5 gradient-primary text-primary-foreground pl-2.5 pr-4 py-2 rounded-full shadow-soft hover:shadow-glow transition-shadow">
      <div className="relative bg-background/20 rounded-full p-1.5">
        <ShoppingBag className="h-4 w-4" />
        <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">5</span>
      </div>
      <div className="hidden sm:flex flex-col items-start leading-none">
        <span className="text-[10px] opacity-80">Cart</span>
        <span className="text-sm font-bold">$87.50</span>
      </div>
    </button>
  );
}
