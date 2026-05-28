import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useAuth } from "@/lib/store";
import { useState } from "react";
import { toast } from "sonner";
import { Leaf, Eye, EyeOff, UserPlus } from "lucide-react";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create Account — Freshly Market" },
      { name: "description", content: "Join Freshly Market for fresh organic groceries." },
    ],
  }),
  component: SignupPage,
});

const USERS_KEY = "freshly_users";

function getUsers(): Record<string, { name: string; phone: string; password: string }> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function saveUser(
  email: string,
  data: { name: string; phone: string; password: string }
) {
  const users = getUsers();
  users[email.toLowerCase()] = data;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function SignupPage() {
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) {
    navigate({ to: "/account" });
    return null;
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.password) {
      toast.error("Please fill in all fields");
      return;
    }

    // Basic Indian phone validation: 10 digits, starts with 6-9
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length !== 10 || !/^[6-9]/.test(phoneDigits)) {
      toast.error("Enter a valid 10-digit Indian mobile number");
      return;
    }

    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (form.password !== form.confirm) {
      toast.error("Passwords do not match");
      return;
    }

    const users = getUsers();
    if (users[form.email.toLowerCase()]) {
      toast.error("An account with this email already exists. Please log in.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const formattedPhone = `+91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`;
      saveUser(form.email, {
        name: form.name.trim(),
        phone: formattedPhone,
        password: form.password,
      });
      login({
        name: form.name.trim(),
        email: form.email.toLowerCase(),
        phone: formattedPhone,
      });
      toast.success(`Account created! Welcome, ${form.name.trim()}!`);
      navigate({ to: "/account" });
    }, 600);
  };

  return (
    <SiteLayout>
      <div className="min-h-[70vh] flex items-center justify-center px-3 py-12 sm:px-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center shadow-glow mb-3">
              <Leaf className="h-7 w-7 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-extrabold">Create your account</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Join Freshly for fresh organic groceries
            </p>
          </div>

          <div className="bg-card border rounded-3xl p-6 sm:p-8 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Full Name <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Arjun Kumar"
                  required
                  className="w-full bg-muted rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Email address <span className="text-destructive">*</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="arjun@example.com"
                  required
                  className="w-full bg-muted rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Mobile Number <span className="text-destructive">*</span>
                </label>
                <div className="flex items-center bg-muted rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-primary">
                  <span className="pl-4 pr-2 text-sm font-semibold text-muted-foreground shrink-0">
                    +91
                  </span>
                  <div className="w-px h-5 bg-border shrink-0" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="98765 43210"
                    maxLength={10}
                    required
                    className="flex-1 bg-transparent px-3 py-3 text-sm focus:outline-none"
                  />
                </div>
                <p className="text-[10px] text-muted-foreground mt-1 px-2">
                  10-digit Indian mobile number
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Password <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={form.password}
                    onChange={set("password")}
                    placeholder="Min. 6 characters"
                    required
                    className="w-full bg-muted rounded-full px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Confirm Password <span className="text-destructive">*</span>
                </label>
                <input
                  type={showPw ? "text" : "password"}
                  value={form.confirm}
                  onChange={set("confirm")}
                  placeholder="Re-enter password"
                  required
                  className="w-full bg-muted rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full gradient-primary text-primary-foreground rounded-full py-3 font-bold flex items-center justify-center gap-2 shadow-soft hover:shadow-glow transition-shadow disabled:opacity-60"
              >
                {loading ? (
                  <span className="h-4 w-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <UserPlus className="h-4 w-4" />
                )}
                {loading ? "Creating account…" : "Create Account"}
              </button>
            </form>

            <div className="mt-5 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-semibold hover:underline">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
