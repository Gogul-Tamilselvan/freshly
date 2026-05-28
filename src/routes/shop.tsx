import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/products";
import { useState, useMemo } from "react";
import { Filter, SlidersHorizontal, X, Search } from "lucide-react";
import { z } from "zod";

const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Shop All Groceries — Freshly Market" },
      {
        name: "description",
        content: "Browse our full catalog of fresh produce, dairy, snacks, and pantry staples.",
      },
      { property: "og:title", content: "Shop — Freshly Market" },
      { property: "og:description", content: "Browse our full catalog of fresh groceries." },
    ],
  }),
  component: ShopPage,
});

const categories = ["Vegetables", "Fruits", "Beverages", "Meat", "Fish", "Dairy", "Snacks", "Bakery", "Pet", "Household"];
const priceRanges = [
  { label: "Under ₹100", min: 0, max: 100 },
  { label: "₹100 – ₹250", min: 100, max: 250 },
  { label: "₹250 – ₹500", min: 250, max: 500 },
  { label: "Over ₹500", min: 500, max: Infinity },
];
const sortOptions = [
  { label: "Default", value: "default" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
  { label: "Most Reviews", value: "reviews" },
];

function ShopPage() {
  const { q, category: urlCategory } = Route.useSearch();

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    urlCategory ? [urlCategory] : []
  );
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState(q ?? "");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const togglePrice = (label: string) => {
    setSelectedPrices((prev) =>
      prev.includes(label) ? prev.filter((p) => p !== label) : [...prev, label]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPrices([]);
    setMinRating(0);
    setSearchQuery("");
    setSortBy("default");
  };

  const filtered = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Price filter
    if (selectedPrices.length > 0) {
      result = result.filter((p) =>
        selectedPrices.some((label) => {
          const range = priceRanges.find((r) => r.label === label);
          return range ? p.price >= range.min && p.price < range.max : false;
        })
      );
    }

    // Rating filter
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "reviews":
        result.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return result;
  }, [searchQuery, selectedCategories, selectedPrices, minRating, sortBy]);

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedPrices.length > 0 ||
    minRating > 0 ||
    searchQuery.trim().length > 0;

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Search within shop */}
      <div>
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Search className="h-3.5 w-3.5" /> Search
        </h3>
        <div className="flex items-center bg-muted rounded-full px-3 py-2 gap-2">
          <Search className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products…"
            className="bg-transparent text-sm flex-1 focus:outline-none"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")}>
              <X className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      <FilterGroup title="Category" icon={<Filter className="h-3.5 w-3.5" />}>
        {categories.map((cat) => (
          <label key={cat} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary">
            <input
              type="checkbox"
              checked={selectedCategories.includes(cat)}
              onChange={() => toggleCategory(cat)}
              className="accent-primary h-4 w-4"
            />
            {cat}
            <span className="ml-auto text-xs text-muted-foreground">
              ({products.filter((p) => p.category === cat).length})
            </span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Price Range" icon={<Filter className="h-3.5 w-3.5" />}>
        {priceRanges.map((r) => (
          <label key={r.label} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary">
            <input
              type="checkbox"
              checked={selectedPrices.includes(r.label)}
              onChange={() => togglePrice(r.label)}
              className="accent-primary h-4 w-4"
            />
            {r.label}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Min Rating" icon={<Filter className="h-3.5 w-3.5" />}>
        {[4.5, 4.0, 3.5].map((r) => (
          <label key={r} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary">
            <input
              type="radio"
              name="rating"
              checked={minRating === r}
              onChange={() => setMinRating(minRating === r ? 0 : r)}
              className="accent-primary h-4 w-4"
            />
            {r}+ ★
          </label>
        ))}
      </FilterGroup>

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-destructive hover:bg-destructive/10 py-2 rounded-full transition-colors"
        >
          <X className="h-4 w-4" /> Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-8 sm:px-4">
        <div className="flex flex-col items-start justify-between gap-4 mb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Home / Shop</p>
            <h1 className="text-3xl md:text-4xl font-extrabold">All Products</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {filtered.length} item{filtered.length !== 1 ? "s" : ""} found
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 sm:flex-none bg-card border rounded-full px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="md:hidden flex items-center gap-2 px-4 py-2.5 bg-card border rounded-full text-sm font-semibold"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {hasActiveFilters && (
                <span className="h-5 w-5 rounded-full gradient-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                  {selectedCategories.length + selectedPrices.length + (minRating > 0 ? 1 : 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile filters panel */}
        {mobileFiltersOpen && (
          <div className="md:hidden bg-card border rounded-3xl p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Filters</h3>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterPanel />
          </div>
        )}

        <div className="grid md:grid-cols-[260px_1fr] gap-6">
          {/* Desktop sidebar */}
          <aside className="hidden md:block bg-card rounded-3xl border p-6 h-fit sticky top-44">
            <FilterPanel />
          </aside>

          {/* Products grid */}
          <div>
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-bold text-lg">No products found</p>
                  <p className="text-muted-foreground text-sm mt-1">Try adjusting your filters</p>
                </div>
                <button
                  onClick={clearFilters}
                  className="gradient-primary text-primary-foreground px-5 py-2.5 rounded-full font-semibold text-sm"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

function FilterGroup({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
        {icon}
        {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
