import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useAuth } from "@/lib/store";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  LogOut,
  ChevronRight,
  Truck,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My Account — Freshly Market" },
      { name: "description", content: "Manage your Freshly Market account." },
    ],
  }),
  component: AccountPage,
});

const USERS_KEY = "freshly_users";

function getStoredUser(email: string) {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) ?? "{}");
    return users[email.toLowerCase()] ?? null;
  } catch {
    return null;
  }
}

function saveStoredUser(
  email: string,
  data: { name: string; phone: string; password: string }
) {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) ?? "{}");
    users[email.toLowerCase()] = data;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {}
}

const mockOrders = [
  { id: "FM12345678", date: "25 May 2026", items: 4, total: 1249, status: "delivered" as const },
  { id: "FM87654321", date: "20 May 2026", items: 2, total: 478, status: "in-transit" as const },
  { id: "FM11223344", date: "15 May 2026", items: 6, total: 1890, status: "delivered" as const },
];

type Tab = "profile" | "orders" | "addresses" | "payments";

function AccountPage() {
  const { user, login, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("profile");

  // Profile form — seeded from auth user
  const [profile, setProfile] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
  });

  // Keep form in sync if user changes (e.g. after login)
  useEffect(() => {
    if (user) {
      setProfile({ name: user.name, email: user.email, phone: user.phone });
    }
  }, [user]);

  if (!isLoggedIn) {
    return (
      <SiteLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-5 px-4 text-center">
          <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
            <User className="h-10 w-10 text-muted-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold mb-1">Sign in to your account</h1>
            <p className="text-muted-foreground text-sm">
              Access your orders, wishlist, and profile
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/login"
              search={{ redirect: "/account" }}
              className="gradient-primary text-primary-foreground px-6 py-2.5 rounded-full font-bold text-sm shadow-soft hover:shadow-glow transition-shadow"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="border px-6 py-2.5 rounded-full font-bold text-sm hover:bg-muted transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </SiteLayout>
    );
  }

  const handleSaveProfile = () => {
    // Validate phone
    const phoneDigits = profile.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      toast.error("Enter a valid 10-digit mobile number");
      return;
    }

    // Update localStorage users record
    const stored = getStoredUser(user!.email);
    if (stored) {
      saveStoredUser(user!.email, {
        ...stored,
        name: profile.name,
        phone: profile.phone,
      });
    }

    // Update auth context (re-login with new data)
    login({ ...user!, name: profile.name, phone: profile.phone });
    toast.success("Profile updated!");
  };

  const handleLogout = () => {
    logout();
    toast("Signed out. See you soon!");
    navigate({ to: "/" });
  };

  const tabs: { id: Tab; icon: typeof User; label: string }[] = [
    { id: "profile", icon: User, label: "Profile" },
    { id: "orders", icon: Package, label: "Orders" },
    { id: "addresses", icon: MapPin, label: "Addresses" },
    { id: "payments", icon: CreditCard, label: "Payments" },
  ];

  // Safe to assert — we guard above with !isLoggedIn early return
  const u = user!;

  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-10 sm:px-4">
        <p className="text-xs text-muted-foreground mb-1">Home / Account</p>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-6">My Account</h1>

        <div className="grid md:grid-cols-[260px_1fr] gap-6">
          {/* Sidebar */}
          <aside className="space-y-2">
            {/* Profile card */}
            <div className="bg-card border rounded-3xl p-5 flex items-center gap-3 mb-4">
              <div className="h-14 w-14 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-extrabold text-xl shrink-0">
                {u.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="font-bold truncate">{u.name}</p>
                <p className="text-xs text-muted-foreground truncate">{u.email}</p>
                <p className="text-xs text-muted-foreground truncate">{u.phone}</p>
              </div>
            </div>

            {tabs.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  tab === id
                    ? "gradient-primary text-primary-foreground shadow-soft"
                    : "hover:bg-muted"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
                <ChevronRight className="h-4 w-4 ml-auto" />
              </button>
            ))}

            <Link
              to="/wishlist"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold hover:bg-muted transition-all"
            >
              <Heart className="h-4 w-4" />
              Wishlist
              <ChevronRight className="h-4 w-4 ml-auto" />
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold hover:bg-destructive/10 hover:text-destructive transition-all"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </aside>

          {/* Content */}
          <div>
            {tab === "profile" && (
              <div className="bg-card border rounded-3xl p-5 sm:p-6">
                <h2 className="text-lg font-extrabold mb-5">Personal Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Full Name</label>
                    <input
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full bg-muted rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      disabled
                      className="w-full bg-muted rounded-full px-4 py-3 text-sm opacity-60 cursor-not-allowed"
                    />
                    <p className="text-[10px] text-muted-foreground mt-1 px-2">Email cannot be changed</p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Mobile Number</label>
                    <input
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full bg-muted rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                <button
                  onClick={handleSaveProfile}
                  className="mt-5 gradient-primary text-primary-foreground px-6 py-2.5 rounded-full font-bold text-sm shadow-soft hover:shadow-glow transition-shadow"
                >
                  Save Changes
                </button>
              </div>
            )}

            {tab === "orders" && (
              <div className="space-y-4">
                <h2 className="text-lg font-extrabold">Order History</h2>
                {mockOrders.map((order) => (
                  <div key={order.id} className="bg-card border rounded-3xl p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <p className="font-bold text-sm">Order #{order.id}</p>
                        <p className="text-xs text-muted-foreground">
                          {order.date} · {order.items} items
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {order.status === "delivered" ? (
                          <span className="flex items-center gap-1.5 px-3 py-1 bg-success/20 text-success rounded-full text-xs font-bold">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Delivered
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">
                            <Truck className="h-3.5 w-3.5" /> In Transit
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="font-extrabold text-primary">
                        ₹{order.total.toLocaleString("en-IN")}
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => toast(`Tracking order #${order.id}`)}
                          className="text-xs font-semibold text-primary hover:underline"
                        >
                          Track Order
                        </button>
                        <button
                          onClick={() => toast(`Reordering #${order.id}`)}
                          className="text-xs font-semibold px-3 py-1.5 gradient-primary text-primary-foreground rounded-full"
                        >
                          Reorder
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "addresses" && (
              <div className="bg-card border rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-extrabold">Saved Addresses</h2>
                  <button
                    onClick={() => toast("Add address (demo)")}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    + Add New
                  </button>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      label: "Home",
                      address: "12, Nehru Street, Pattukottai - 614601, Thanjavur, Tamil Nadu",
                      default: true,
                    },
                    {
                      label: "Work",
                      address: "45, Gandhi Road, Pattukottai - 614602, Thanjavur, Tamil Nadu",
                      default: false,
                    },
                  ].map((a) => (
                    <div key={a.label} className="flex items-start gap-3 p-4 bg-muted/50 rounded-2xl">
                      <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-bold text-sm">{a.label}</p>
                          {a.default && (
                            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{a.address}</p>
                      </div>
                      <button
                        onClick={() => toast(`Edit ${a.label} address (demo)`)}
                        className="text-xs font-semibold text-primary hover:underline shrink-0"
                      >
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "payments" && (
              <div className="bg-card border rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-extrabold">Payment Methods</h2>
                  <button
                    onClick={() => toast("Add payment method (demo)")}
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    + Add New
                  </button>
                </div>
                <div className="space-y-3">
                  {[
                    { type: "Visa", last4: "4242", expiry: "12/27", default: true },
                    { type: "Mastercard", last4: "8888", expiry: "06/26", default: false },
                  ].map((c) => (
                    <div key={c.last4} className="flex items-center gap-3 p-4 bg-muted/50 rounded-2xl">
                      <div className="h-10 w-14 rounded-lg bg-background border flex items-center justify-center">
                        <span className="text-xs font-extrabold">{c.type}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">•••• •••• •••• {c.last4}</p>
                        <p className="text-xs text-muted-foreground">Expires {c.expiry}</p>
                      </div>
                      {c.default && (
                        <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded">
                          Default
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
