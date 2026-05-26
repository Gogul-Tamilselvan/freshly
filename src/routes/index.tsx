import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { CategoryRail } from "@/components/home/CategoryRail";
import { HeroBanner } from "@/components/home/HeroBanner";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { DealsBanner } from "@/components/home/DealsBanner";
import { TopSellers } from "@/components/home/TopSellers";
import { TrendingSlider } from "@/components/home/TrendingSlider";
import { AppPromo } from "@/components/home/AppPromo";
import { WhyShop } from "@/components/home/WhyShop";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Freshly Market — Premium Online Grocery & Fast Delivery" },
      { name: "description", content: "Shop fresh organic groceries online. Vegetables, fruits, dairy and more with 90-minute delivery." },
      { property: "og:title", content: "Freshly Market — Premium Online Grocery" },
      { property: "og:description", content: "Fresh organic groceries delivered to your door in 90 minutes." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <CategoryRail />
      <HeroBanner />
      <FeaturedProducts />
      <DealsBanner />
      <TopSellers />
      <TrendingSlider />
      <AppPromo />
      <WhyShop />
      <Testimonials />
      <Newsletter />
    </SiteLayout>
  );
}
