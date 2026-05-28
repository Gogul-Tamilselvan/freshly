import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Freshly Market" },
      {
        name: "description",
        content: "Get in touch with the Freshly Market team. We're here to help 24/7.",
      },
      { property: "og:title", content: "Contact — Freshly Market" },
      { property: "og:description", content: "We're here to help 24/7." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-10 sm:px-4">
        <p className="text-xs text-muted-foreground mb-1">Home / Contact</p>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-2">Let's get in touch</h1>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Questions about orders, vendors, or delivery? We respond in under 2 hours.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {[
            { icon: Phone, label: "Call us", value: "+91 94876 12345", tone: "bg-promo-mint" },
            {
              icon: Mail,
              label: "Email us",
              value: "hello@freshly.market",
              tone: "bg-promo-yellow",
            },
            {
              icon: MapPin,
              label: "Visit us",
              value: "12, Nehru Street, Pattukottai",
              tone: "bg-promo-purple",
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.label} className={`${c.tone} rounded-3xl p-6`}>
                <div className="h-12 w-12 rounded-xl bg-background/80 flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold uppercase opacity-70 mb-1">{c.label}</p>
                <p className="font-bold">{c.value}</p>
              </div>
            );
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Message sent! We'll be in touch soon.");
          }}
          className="grid md:grid-cols-2 gap-4 bg-card rounded-3xl border p-5 sm:p-6 md:p-8 max-w-3xl"
        >
          <div className="md:col-span-2 flex items-center gap-2 mb-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-extrabold">Send us a message</h2>
          </div>
          <Field label="Your name" placeholder="Jane Doe" />
          <Field label="Email" type="email" placeholder="jane@example.com" />
          <Field label="Subject" placeholder="What's this about?" full />
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold mb-1.5">Message</label>
            <textarea
              required
              rows={5}
              placeholder="Tell us how we can help…"
              className="w-full bg-muted rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button className="md:col-span-2 gradient-primary text-primary-foreground rounded-full py-3 font-bold shadow-soft hover:shadow-glow transition-shadow">
            Send Message
          </button>
        </form>
      </div>
    </SiteLayout>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  full,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  full?: boolean;
}) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="block text-xs font-semibold mb-1.5">{label}</label>
      <input
        required
        type={type}
        placeholder={placeholder}
        className="w-full bg-muted rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
