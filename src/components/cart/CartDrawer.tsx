import { useCart } from "@/lib/store";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight, PackageOpen } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, total, count, clearCart } = useCart();

  const delivery = total > 499 ? 0 : 49;
  const grandTotal = total + delivery;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="w-full max-w-md flex flex-col p-0">
        <SheetHeader className="px-5 py-4 border-b">
          <SheetTitle className="flex items-center gap-2 text-lg font-extrabold">
            <ShoppingBag className="h-5 w-5 text-primary" />
            Your Cart
            {count > 0 && (
              <span className="ml-auto text-xs font-semibold text-muted-foreground">
                {count} item{count !== 1 ? "s" : ""}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
              <PackageOpen className="h-10 w-10 text-muted-foreground" />
            </div>
            <div>
              <p className="font-bold text-lg">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add some fresh items to get started
              </p>
            </div>
            <button
              onClick={closeCart}
              className="gradient-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold text-sm"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Items list */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-3 items-start">
                  <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-muted">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-primary">{product.category}</p>
                    <p className="text-sm font-semibold leading-snug line-clamp-2">{product.name}</p>
                    <p className="text-sm font-extrabold text-primary mt-1">
                      ₹{(product.price * qty).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="flex items-center bg-muted rounded-full">
                      <button
                        onClick={() => updateQty(product.id, qty - 1)}
                        className="p-1.5 hover:text-primary"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-bold w-5 text-center">{qty}</span>
                      <button
                        onClick={() => updateQty(product.id, qty + 1)}
                        className="p-1.5 hover:text-primary"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t px-5 py-4 space-y-3">
              {total < 499 && (
                <div className="bg-primary/10 rounded-xl px-3 py-2 text-xs text-primary font-semibold">
                  Add ₹{(499 - total).toLocaleString("en-IN")} more for free delivery
                </div>
              )}
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">₹{total.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className={`font-semibold ${delivery === 0 ? "text-success" : ""}`}>
                    {delivery === 0 ? "FREE" : `₹${delivery}`}
                  </span>
                </div>
                <div className="flex justify-between font-extrabold text-base pt-1 border-t">
                  <span>Total</span>
                  <span className="text-primary">₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  onClick={clearCart}
                  className="flex-1 border rounded-full py-2.5 text-sm font-semibold hover:bg-muted transition-colors"
                >
                  Clear
                </button>
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="flex-[2] gradient-primary text-primary-foreground rounded-full py-2.5 text-sm font-bold flex items-center justify-center gap-2 shadow-soft hover:shadow-glow transition-shadow"
                >
                  Checkout <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
