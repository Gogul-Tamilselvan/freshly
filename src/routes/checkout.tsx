import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useCart } from "@/lib/store";
import { useState } from "react";
import { toast } from "sonner";
import {
  ChevronRight,
  CreditCard,
  Smartphone,
  Banknote,
  ShieldCheck,
  CheckCircle2,
  Truck,
} from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Freshly Market" },
      { name: "description", content: "Complete your order at Freshly Market." },
    ],
  }),
  component: CheckoutPage,
});

type Step = "address" | "payment" | "review" | "success";

function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("address");
  const [payMethod, setPayMethod] = useState<"card" | "upi" | "cod">("card");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    state: "",
  });

  const delivery = total > 499 ? 0 : 49;
  const grandTotal = total + delivery;

  const orderId = `FM${Date.now().toString().slice(-8)}`;

  if (items.length === 0 && step !== "success") {
    return (
      <SiteLayout>
        <div className="container mx-auto px-3 py-20 sm:px-4 text-center">
          <h1 className="text-2xl font-extrabold mb-3">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">Add some items before checking out.</p>
          <Link
            to="/shop"
            className="gradient-primary text-primary-foreground px-6 py-3 rounded-full font-bold inline-block"
          >
            Shop Now
          </Link>
        </div>
      </SiteLayout>
    );
  }

  const handlePlaceOrder = () => {
    clearCart();
    setStep("success");
    toast.success("Order placed successfully!");
  };

  if (step === "success") {
    return (
      <SiteLayout>
        <div className="container mx-auto px-3 py-16 sm:px-4 max-w-lg text-center">
          <div className="h-24 w-24 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12 text-success" />
          </div>
          <h1 className="text-3xl font-extrabold mb-2">Order Placed!</h1>
          <p className="text-muted-foreground mb-2">
            Thank you, {form.name || "valued customer"}! Your order has been confirmed.
          </p>
          <p className="text-sm font-bold text-primary mb-6">Order ID: #{orderId}</p>
          <div className="bg-card border rounded-2xl p-5 mb-6 text-left space-y-3">
            <div className="flex items-center gap-3">
              <Truck className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold text-sm">Estimated Delivery</p>
                <p className="text-xs text-muted-foreground">Within 90 minutes</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold text-sm">Order Total</p>
                <p className="text-xs text-muted-foreground">₹{grandTotal.toLocaleString("en-IN")}</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              to="/"
              className="flex-1 border rounded-full py-3 text-sm font-semibold text-center hover:bg-muted transition-colors"
            >
              Back to Home
            </Link>
            <Link
              to="/shop"
              className="flex-1 gradient-primary text-primary-foreground rounded-full py-3 text-sm font-bold text-center"
            >
              Shop More
            </Link>
          </div>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-8 sm:px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/shop" className="hover:text-primary">Cart</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">Checkout</span>
        </nav>

        <h1 className="text-3xl font-extrabold mb-6">Checkout</h1>

        {/* Steps indicator */}
        <div className="flex items-center gap-2 mb-8">
          {(["address", "payment", "review"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step === s
                    ? "gradient-primary text-primary-foreground shadow-soft"
                    : ["address", "payment", "review"].indexOf(step) > i
                      ? "bg-success text-white"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {["address", "payment", "review"].indexOf(step) > i ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  i + 1
                )}
              </div>
              <span className={`text-xs font-semibold capitalize hidden sm:block ${step === s ? "text-foreground" : "text-muted-foreground"}`}>
                {s}
              </span>
              {i < 2 && <div className="h-px w-8 bg-border" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          {/* Left: form steps */}
          <div>
            {step === "address" && (
              <div className="bg-card border rounded-3xl p-5 sm:p-6 space-y-4">
                <h2 className="text-lg font-extrabold">Delivery Address</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field
                    label="Full Name"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    placeholder="Jane Doe"
                    required
                  />
                  <Field
                    label="Phone"
                    value={form.phone}
                    onChange={(v) => setForm({ ...form, phone: v })}
                    placeholder="+91 98765 43210"
                    required
                  />
                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    placeholder="jane@example.com"
                    required
                    full
                  />
                  <Field
                    label="Address"
                    value={form.address}
                    onChange={(v) => setForm({ ...form, address: v })}
                    placeholder="123 Main Street, Apt 4B"
                    required
                    full
                  />
                  <Field
                    label="City"
                    value={form.city}
                    onChange={(v) => setForm({ ...form, city: v })}
                    placeholder="Mumbai"
                    required
                  />
                  <Field
                    label="Pincode"
                    value={form.pincode}
                    onChange={(v) => setForm({ ...form, pincode: v })}
                    placeholder="400001"
                    required
                  />
                  <Field
                    label="State"
                    value={form.state}
                    onChange={(v) => setForm({ ...form, state: v })}
                    placeholder="Maharashtra"
                    required
                    full
                  />
                </div>
                <button
                  onClick={() => {
                    if (!form.name || !form.phone || !form.address || !form.city || !form.pincode) {
                      toast.error("Please fill in all required fields");
                      return;
                    }
                    setStep("payment");
                  }}
                  className="w-full gradient-primary text-primary-foreground rounded-full py-3 font-bold shadow-soft hover:shadow-glow transition-shadow"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === "payment" && (
              <div className="bg-card border rounded-3xl p-5 sm:p-6 space-y-4">
                <h2 className="text-lg font-extrabold">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { id: "card" as const, icon: CreditCard, label: "Credit / Debit Card", desc: "Visa, Mastercard, Amex" },
                    { id: "upi" as const, icon: Smartphone, label: "UPI", desc: "GPay, PhonePe, Paytm" },
                    { id: "cod" as const, icon: Banknote, label: "Cash on Delivery", desc: "Pay when delivered" },
                  ].map((m) => {
                    const Icon = m.icon;
                    return (
                      <label
                        key={m.id}
                        className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${payMethod === m.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={m.id}
                          checked={payMethod === m.id}
                          onChange={() => setPayMethod(m.id)}
                          className="accent-primary"
                        />
                        <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{m.label}</p>
                          <p className="text-xs text-muted-foreground">{m.desc}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {payMethod === "card" && (
                  <div className="space-y-3 pt-2">
                    <Field label="Card Number" placeholder="1234 5678 9012 3456" value="" onChange={() => {}} />
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Expiry" placeholder="MM / YY" value="" onChange={() => {}} />
                      <Field label="CVV" placeholder="•••" value="" onChange={() => {}} />
                    </div>
                    <Field label="Name on Card" placeholder="Jane Doe" value="" onChange={() => {}} />
                  </div>
                )}

                {payMethod === "upi" && (
                  <Field label="UPI ID" placeholder="yourname@upi" value="" onChange={() => {}} />
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep("address")}
                    className="flex-1 border rounded-full py-3 text-sm font-semibold hover:bg-muted transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep("review")}
                    className="flex-[2] gradient-primary text-primary-foreground rounded-full py-3 font-bold shadow-soft hover:shadow-glow transition-shadow"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === "review" && (
              <div className="bg-card border rounded-3xl p-5 sm:p-6 space-y-5">
                <h2 className="text-lg font-extrabold">Review Your Order</h2>

                {/* Delivery address summary */}
                <div className="bg-muted/50 rounded-2xl p-4">
                  <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Delivering to</p>
                  <p className="font-semibold text-sm">{form.name}</p>
                  <p className="text-sm text-muted-foreground">{form.address}, {form.city} - {form.pincode}</p>
                  <p className="text-sm text-muted-foreground">{form.phone}</p>
                </div>

                {/* Payment summary */}
                <div className="bg-muted/50 rounded-2xl p-4">
                  <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Payment</p>
                  <p className="font-semibold text-sm capitalize">
                    {payMethod === "card" ? "Credit / Debit Card" : payMethod === "upi" ? "UPI" : "Cash on Delivery"}
                  </p>
                </div>

                {/* Items */}
                <div className="space-y-3">
                  {items.map(({ product, qty }) => (
                    <div key={product.id} className="flex gap-3 items-center">
                      <div className="h-12 w-12 rounded-xl overflow-hidden bg-muted shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold line-clamp-1">{product.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {qty}</p>
                      </div>
                      <p className="text-sm font-bold text-primary shrink-0">
                        ₹{(product.price * qty).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep("payment")}
                    className="flex-1 border rounded-full py-3 text-sm font-semibold hover:bg-muted transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-[2] gradient-primary text-primary-foreground rounded-full py-3 font-bold shadow-soft hover:shadow-glow transition-shadow"
                  >
                    Place Order · ₹{grandTotal.toLocaleString("en-IN")}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: order summary */}
          <div className="bg-card border rounded-3xl p-5 h-fit sticky top-44">
            <h3 className="font-extrabold text-base mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              {items.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-2 items-center">
                  <div className="h-10 w-10 rounded-lg overflow-hidden bg-muted shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <p className="flex-1 text-xs font-medium line-clamp-2">{product.name}</p>
                  <p className="text-xs font-bold shrink-0">×{qty}</p>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 space-y-2 text-sm">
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
            <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-success" />
              Secure checkout — 256-bit SSL
            </div>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
  full,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  full?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="block text-xs font-semibold mb-1.5">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-muted rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
