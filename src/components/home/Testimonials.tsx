import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Priya Subramaniam",
    role: "Verified Buyer",
    rating: 5,
    text: "Best grocery service I've used! The produce arrives so fresh and the app is a breeze. Same-day delivery actually works.",
  },
  {
    name: "Karthikeyan Natarajan",
    role: "Verified Buyer",
    rating: 5,
    text: "Switched from my old supermarket and never looked back. Better prices, better quality, and the vendors are excellent.",
  },
  {
    name: "Deepa Venkatesh",
    role: "Verified Buyer",
    rating: 5,
    text: "The flash sales are unreal. I've saved hundreds this month alone and the organic selection is genuinely top tier.",
  },
];

export function Testimonials() {
  return (
    <section className="container mx-auto px-3 py-10 sm:px-4">
      <div className="text-center mb-8">
        <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
          Loved by customers
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">
          What shoppers are saying
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {reviews.map((r) => (
          <div
            key={r.name}
            className="bg-card rounded-3xl p-6 border hover:shadow-card transition-shadow relative"
          >
            <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/15" />
            <div className="flex mb-3">
              {Array.from({ length: r.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
              ))}
            </div>
            <p className="text-sm leading-relaxed mb-5">"{r.text}"</p>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                {r.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="font-bold text-sm">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
