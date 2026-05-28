import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "10 Seasonal Recipes You Need to Try This Fall",
    category: "Recipes",
    date: "Nov 2026",
    tone: "bg-promo-orange",
  },
  {
    title: "How We Source Our 100% Organic Produce",
    category: "Sourcing",
    date: "Oct 2026",
    tone: "bg-promo-mint",
  },
  {
    title: "Meal Prep on a Budget: A Complete Guide",
    category: "Tips",
    date: "Oct 2026",
    tone: "bg-promo-yellow",
  },
  {
    title: "Meet the Farmers Behind Your Favorite Veggies",
    category: "Stories",
    date: "Sep 2026",
    tone: "bg-promo-purple",
  },
  {
    title: "The Ultimate Guide to Storing Fresh Produce",
    category: "Tips",
    date: "Sep 2026",
    tone: "bg-promo-pink",
  },
  {
    title: "Why Local Matters: Our Vendor Promise",
    category: "Sourcing",
    date: "Aug 2026",
    tone: "bg-promo-blue",
  },
];

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Tips, Recipes & Stories from Freshly Market" },
      {
        name: "description",
        content:
          "Discover recipes, sourcing stories, and grocery shopping tips from the Freshly Market team.",
      },
      { property: "og:title", content: "Blog — Freshly Market" },
      { property: "og:description", content: "Fresh recipes and stories." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-10 sm:px-4">
        <p className="text-xs text-muted-foreground mb-1">Home / Blog</p>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-2">From the Freshly Journal</h1>
        <p className="text-muted-foreground mb-8">
          Recipes, sourcing stories, and tips to shop smarter.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((p) => (
            <article
              key={p.title}
              className={`${p.tone} rounded-3xl p-5 sm:p-7 min-h-[220px] sm:min-h-[260px] flex flex-col justify-between hover:shadow-float transition-all hover:-translate-y-1 group cursor-pointer`}
            >
              <span className="text-[10px] font-bold uppercase tracking-wider bg-background/60 px-2 py-1 rounded w-fit">
                {p.category}
              </span>
              <div>
                <h2 className="text-xl font-extrabold mb-2 group-hover:underline">{p.title}</h2>
                <div className="flex items-center justify-between text-xs">
                  <span className="opacity-70">{p.date}</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
