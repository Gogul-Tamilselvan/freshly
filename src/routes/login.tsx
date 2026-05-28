import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useAuth } from "@/lib/store";
import { useState } from "react";
import { toast } from "sonner";
import { Leaf, Eye, EyeOff, LogIn } from "lucide-react";
import { z } from "zod";

const searchSchema = z.object({
  redirect: z.string().optional(),
});

export const Route = createFileRoute("/login")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Login — Freshly Market" },
      { name: "description", content: "Sign in to your Freshly Market account." },
    ],
  }),
  component: LoginPage,
});

// Simple in-memory "registered users" backed by localStorage
const USERS_KEY = "freshly_users";

function getUsers(): Record<string, { name: string; phone: string; password: string }> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function LoginPage() {
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const { redirect } = Route.useSearch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) {
    navigate({ to: redirect ?? "/account" });
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const users = getUsers();
      const stored = users[email.toLowerCase()];

      if (!stored) {
        toast.error("No account found with this email. Please sign up.");
        setLoading(false);
        return;
      }
      if (stored.password !== password) {
        toast.error("Incorrect password. Please try again.");
        setLoading(false);
        return;
      }

      login({ name: stored.name, email: email.toLowerCase(), phone: stored.phone });
      toast.success(`Welcome back, ${stored.name}!`);
      navigate({ to: redirect ?? "/account" });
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
            <h1 className="text-2xl font-extrabold">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-1">Sign in to your Freshly account</p>
          </div>

          <div className="bg-card border rounded-3xl p-6 sm:p-8 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Email address <span className="text-destructive">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-muted rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Password <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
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

              <button
                type="submit"
                disabled={loading}
                className="w-full gradient-primary text-primary-foreground rounded-full py-3 font-bold flex items-center justify-center gap-2 shadow-soft hover:shadow-glow transition-shadow disabled:opacity-60"
              >
                {loading ? (
                  <span className="h-4 w-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                {loading ? "Signing in…" : "Sign In"}
              </button>
            </form>

            <div className="mt-5 text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary font-semibold hover:underline">
                Create one
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
