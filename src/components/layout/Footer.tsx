import { Leaf, Facebook, Twitter, Instagram, Youtube, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-muted/40 border-t border-border mt-12 pb-20 md:pb-0">
      <div className="container mx-auto px-3 py-12 sm:px-4 sm:py-14">
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-5 gap-8">
          <div className="min-[420px]:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-2xl font-extrabold">Freshly</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              Premium organic groceries delivered to your door in under 90 minutes. Sourced from
              local farmers and trusted vendors across the country.
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-primary" /> 12, Nehru Street, Pattukottai - 614601, TN
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" /> +91 94876 12345
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" /> hello@freshly.market
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  className="h-9 w-9 rounded-full bg-background hover:gradient-primary hover:text-primary-foreground transition-all flex items-center justify-center border"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          <FooterCol
            title="Shop"
            links={[
              ["Vegetables", "/shop"],
              ["Fresh Fruits", "/shop"],
              ["Dairy", "/shop"],
              ["Snacks", "/shop"],
              ["Bakery", "/shop"],
            ]}
          />
          <FooterCol
            title="Support"
            links={[
              ["Help Center", "/contact"],
              ["Track Order", "/contact"],
              ["Returns", "/contact"],
              ["Shipping", "/contact"],
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              ["About Us", "/blog"],
              ["Vendors", "/vendors"],
              ["Blog", "/blog"],
              ["Careers", "/contact"],
              ["Privacy", "/contact"],
            ]}
          />
        </div>

        <div className="mt-12 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 Freshly Market. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span>We accept:</span>
            {["VISA", "MC", "AMEX", "PayPal", "Apple Pay"].map((p) => (
              <span
                key={p}
                className="px-2.5 py-1 bg-background rounded border text-[10px] font-bold"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="font-bold mb-4 text-sm">{title}</h4>
      <ul className="space-y-2.5 text-sm text-muted-foreground">
        {links.map(([label, to]) => (
          <li key={label}>
            <Link to={to} className="hover:text-primary transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
