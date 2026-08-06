import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import {
  Apple,
  Carrot,
  Beef,
  Fish,
  Milk,
  Cookie,
  Croissant,
  CupSoda,
  Dog,
  Sparkles,
} from "lucide-react";

import catVegetables from "@/assets/cats/cat_vegetables_1786020430676.png";
import catFruits from "@/assets/cats/cat_fruits_1786020452653.png";
import catBeverages from "@/assets/cats/cat_beverages_1786020472471.png";
import catMeat from "@/assets/cats/cat_meat_1786020483054.png";
import catFish from "@/assets/cats/cat_fish_1786020498367.png";
import catDairy from "@/assets/cats/cat_dairy_1786020510453.png";
import catSnacks from "@/assets/cats/cat_snacks_1786020521768.png";
import catBakery from "@/assets/cats/cat_bakery_1786020532224.png";
import catPet from "@/assets/cats/cat_pet_1786020653466.png";

const cats = [
  { icon: Carrot, image: catVegetables, label: "Vegetables", count: 124, tone: "gradient-mint", shopCat: "Vegetables" },
  { icon: Apple, image: catFruits, label: "Fresh Fruits", count: 87, tone: "bg-promo-pink", shopCat: "Fruits" },
  { icon: CupSoda, image: catBeverages, label: "Beverages", count: 64, tone: "bg-promo-blue", shopCat: "Beverages" },
  { icon: Beef, image: catMeat, label: "Meat", count: 42, tone: "bg-promo-orange", shopCat: "Meat" },
  { icon: Fish, image: catFish, label: "Fish & Seafood", count: 38, tone: "bg-promo-blue", shopCat: "Fish" },
  { icon: Milk, image: catDairy, label: "Dairy", count: 56, tone: "bg-promo-yellow", shopCat: "Dairy" },
  { icon: Cookie, image: catSnacks, label: "Snacks", count: 112, tone: "bg-promo-orange", shopCat: "Snacks" },
  { icon: Croissant, image: catBakery, label: "Bakery", count: 49, tone: "gradient-orange", shopCat: "Bakery" },
  { icon: Dog, image: catPet, label: "Pet Foods", count: 31, tone: "bg-promo-purple", shopCat: "Pet" },
  { icon: Sparkles, image: null, label: "Household", count: 78, tone: "gradient-purple", shopCat: "Household" },
];

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Browse Categories — Freshly Market" },
      {
        name: "description",
        content: "Browse all grocery categories from fresh produce to pantry essentials.",
      },
      { property: "og:title", content: "Categories — Freshly Market" },
      { property: "og:description", content: "All grocery categories in one place." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-10 sm:px-4">
        <p className="text-xs text-muted-foreground mb-1">Home / Categories</p>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-2">Shop by Category</h1>
        <p className="text-muted-foreground mb-8">
          Find exactly what you need across our 10 main aisles.
        </p>
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {cats.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.label}
                to="/shop"
                search={{ category: c.shopCat }}
                className={`${c.tone} rounded-3xl p-5 sm:p-6 hover:shadow-float transition-all hover:-translate-y-1 group`}
              >
                <div className="h-16 w-16 rounded-2xl bg-background/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform overflow-hidden">
                  {c.image ? (
                    <img src={c.image} alt={c.label} className="h-full w-full object-cover" />
                  ) : (
                    <Icon className="h-8 w-8" strokeWidth={1.5} />
                  )}
                </div>
                <h3 className="font-bold">{c.label}</h3>
                <p className="text-xs opacity-70 mt-1">{c.count} products</p>
              </Link>
            );
          })}
        </div>
      </div>
    </SiteLayout>
  );
}
