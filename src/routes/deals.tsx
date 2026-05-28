import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { DealsBanner } from "@/components/home/DealsBanner";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/products";

export const Route = createFileRoute("/deals")({
  head: () => ({
    meta: [
      { title: "Hot Deals & Flash Sales — Freshly Market" },
      {
        name: "description",
        content: "Limited-time grocery deals, flash sales, and weekly discounts up to 50% off.",
      },
      { property: "og:title", content: "Deals — Freshly Market" },
      { property: "og:description", content: "Save up to 50% on fresh groceries." },
    ],
  }),
  component: DealsPage,
});

function DealsPage() {
  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-10 sm:px-4">
        <p className="text-xs text-muted-foreground mb-1">Home / Deals</p>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-2">Hot Deals & Flash Sales</h1>
        <p className="text-muted-foreground">Grab them before the timer runs out.</p>
      </div>
      <DealsBanner />
      <section className="container mx-auto px-3 py-10 sm:px-4">
        <h2 className="text-2xl font-extrabold mb-6">All deals</h2>
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {products
            .filter((p) => p.oldPrice)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
    </SiteLayout>
  );
}
