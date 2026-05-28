import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { TopSellers } from "@/components/home/TopSellers";

export const Route = createFileRoute("/vendors")({
  head: () => ({
    meta: [
      { title: "Vendor Marketplace — Freshly Market" },
      {
        name: "description",
        content: "Discover trusted local vendors and farms on the Freshly marketplace.",
      },
      { property: "og:title", content: "Vendors — Freshly Market" },
      { property: "og:description", content: "Shop from trusted local vendors." },
    ],
  }),
  component: VendorsPage,
});

function VendorsPage() {
  return (
    <SiteLayout>
      <div className="container mx-auto px-3 py-10 sm:px-4">
        <p className="text-xs text-muted-foreground mb-1">Home / Vendors</p>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-2">Our Vendor Marketplace</h1>
        <p className="text-muted-foreground max-w-2xl">
          A curated network of local farmers, artisans, and family-run shops. Each vendor is
          hand-vetted for quality and freshness.
        </p>
      </div>
      <TopSellers />
      <TopSellers />
    </SiteLayout>
  );
}
