import { Mail, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Newsletter() {
  const [email, setEmail] = useState("");
  return (
    <section className="container mx-auto px-3 py-10 sm:px-4">
      <div className="gradient-primary rounded-3xl p-5 sm:p-8 md:p-14 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 h-32 w-32 rounded-full bg-primary-glow/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
        <div className="relative z-10 max-w-2xl mx-auto text-primary-foreground">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-background/20 rounded-full text-xs font-bold mb-4">
            <Sparkles className="h-3.5 w-3.5" /> EXCLUSIVE PERKS
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-3">
            Get Daily Grocery Deals Delivered
          </h2>
          <p className="opacity-90 mb-7">
            Subscribe and unlock 15% off your first order + weekly insider discounts.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("You're subscribed! Check your inbox 🎉");
              setEmail("");
            }}
            className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto bg-background rounded-3xl p-2 shadow-float sm:rounded-full"
          >
            <div className="flex-1 flex items-center gap-2 px-4">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent text-foreground text-sm py-2.5 focus:outline-none"
              />
            </div>
            <button className="px-6 py-3 gradient-primary text-primary-foreground shadow-soft hover:shadow-glow hover:opacity-95 transition-all rounded-full font-bold text-sm">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
