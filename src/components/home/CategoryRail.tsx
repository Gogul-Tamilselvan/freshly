import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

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
  { image: catVegetables, label: "Vegetables", count: 124, shopCat: "Vegetables" },
  { image: catFruits, label: "Fresh Fruits", count: 87, shopCat: "Fruits" },
  { image: catBeverages, label: "Beverages", count: 64, shopCat: "Beverages" },
  { image: catMeat, label: "Meat", count: 42, shopCat: "Meat" },
  { image: catFish, label: "Fish & Seafood", count: 38, shopCat: "Fish" },
  { image: catDairy, label: "Dairy", count: 56, shopCat: "Dairy" },
  { image: catSnacks, label: "Snacks", count: 112, shopCat: "Snacks" },
  { image: catBakery, label: "Bakery", count: 49, shopCat: "Bakery" },
  { image: catPet, label: "Pet Foods", count: 31, shopCat: "Pet" },
  { icon: Sparkles, tone: "from-promo-purple to-background", label: "Household", count: 78, shopCat: "Household" },
];

export function CategoryRail() {
  return (
    <section className="container mx-auto px-3 py-6 sm:px-4">
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-3 px-3 sm:-mx-4 sm:px-4 w-full justify-start lg:justify-between">
        {cats.map((c) => {
          return (
            <Link
              key={c.label}
              to="/shop"
              search={{ category: c.shopCat }}
              className="group shrink-0 flex flex-col items-center gap-3 min-w-[120px]"
            >
              <div
                className={`h-28 w-28 rounded-[2rem] ${c.tone ? `bg-gradient-to-br ${c.tone}` : "bg-white"} flex items-center justify-center group-hover:shadow-card transition-all group-hover:-translate-y-1.5 border border-border/40 overflow-hidden`}
              >
                {c.image ? (
                  <img src={c.image} alt={c.label} className="h-full w-full object-cover" />
                ) : c.icon ? (
                  <c.icon className="h-10 w-10 text-foreground" strokeWidth={1.5} />
                ) : null}
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold">{c.label}</p>
                <p className="text-xs text-muted-foreground">{c.count} items</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
