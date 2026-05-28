import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import type { Product } from "@/components/product/ProductCard";

// ─── Auth ─────────────────────────────────────────────────────────────────────

export type AuthUser = {
  name: string;
  email: string;
  phone: string;
};

type AuthCtx = {
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  isLoggedIn: boolean;
};

const AuthContext = createContext<AuthCtx | null>(null);

const AUTH_KEY = "freshly_user";

// ─── Cart ────────────────────────────────────────────────────────────────────

export type CartItem = { product: Product; qty: number };

type CartCtx = {
  items: CartItem[];
  addItem: (product: Product, qty?: number) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartCtx | null>(null);

// ─── Wishlist ─────────────────────────────────────────────────────────────────

type WishlistCtx = {
  items: Product[];
  toggle: (product: Product) => void;
  has: (id: string) => boolean;
  count: number;
};

const WishlistContext = createContext<WishlistCtx | null>(null);

// ─── Compare ──────────────────────────────────────────────────────────────────

type CompareCtx = {
  items: Product[];
  toggle: (product: Product) => void;
  has: (id: string) => boolean;
  clear: () => void;
  count: number;
};

const CompareContext = createContext<CompareCtx | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function StoreProvider({ children }: { children: ReactNode }) {
  // Auth
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      return stored ? (JSON.parse(stored) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((u: AuthUser) => {
    setUser(u);
    localStorage.setItem(AUTH_KEY, JSON.stringify(u));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  }, []);

  // Cart
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addItem = useCallback((product: Product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { product, qty }];
    });
    setCartOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((i) => i.product.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.product.id !== id));
    } else {
      setCartItems((prev) =>
        prev.map((i) => (i.product.id === id ? { ...i, qty } : i))
      );
    }
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartTotal = cartItems.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  // Wishlist
  const [wishItems, setWishItems] = useState<Product[]>([]);

  const toggleWish = useCallback((product: Product) => {
    setWishItems((prev) =>
      prev.find((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  }, []);

  const hasWish = useCallback(
    (id: string) => wishItems.some((p) => p.id === id),
    [wishItems]
  );

  // Compare
  const [compareItems, setCompareItems] = useState<Product[]>([]);

  const toggleCompare = useCallback((product: Product) => {
    setCompareItems((prev) => {
      if (prev.find((p) => p.id === product.id)) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) return prev; // max 4
      return [...prev, product];
    });
  }, []);

  const hasCompare = useCallback(
    (id: string) => compareItems.some((p) => p.id === id),
    [compareItems]
  );

  const clearCompare = useCallback(() => setCompareItems([]), []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
      <CartContext.Provider
        value={{
          items: cartItems,
          addItem,
          removeItem,
          updateQty,
          clearCart,
          total: cartTotal,
          count: cartCount,
          isOpen: cartOpen,
          openCart: () => setCartOpen(true),
          closeCart: () => setCartOpen(false),
        }}
      >
        <WishlistContext.Provider
          value={{
            items: wishItems,
            toggle: toggleWish,
            has: hasWish,
            count: wishItems.length,
          }}
        >
          <CompareContext.Provider
            value={{
              items: compareItems,
              toggle: toggleCompare,
              has: hasCompare,
              clear: clearCompare,
              count: compareItems.length,
            }}
          >
            {children}
          </CompareContext.Provider>
        </WishlistContext.Provider>
      </CartContext.Provider>
    </AuthContext.Provider>
  );
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within StoreProvider");
  return ctx;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within StoreProvider");
  return ctx;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within StoreProvider");
  return ctx;
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within StoreProvider");
  return ctx;
}
