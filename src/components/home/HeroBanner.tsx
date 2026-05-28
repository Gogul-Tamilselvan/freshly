import hero from "@/assets/hero-produce.jpg";
import baby from "@/assets/promo-baby.jpg";
import snacks from "@/assets/promo-snacks.jpg";
import dairy from "@/assets/promo-dairy.jpg";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function HeroBanner() {
  return (
    <section className="container mx-auto px-3 pb-8 sm:px-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Main hero */}
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden min-h-[520px] sm:min-h-[420px] lg:min-h-[480px] shadow-card bg-background">
          <img
            src={hero}
            alt="Fresh organic produce"
            className="absolute bottom-0 right-0 h-[48%] w-full object-cover object-center sm:top-0 sm:h-full sm:w-[60%] sm:object-left"
            width={1536}
            height={1024}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background from-44% via-background/95 via-62% to-transparent sm:bg-gradient-to-r sm:from-background sm:from-40% sm:via-background/95 sm:via-55%" />
          <div className="relative z-10 p-5 sm:p-8 lg:p-14 max-w-xl h-full flex flex-col justify-start sm:justify-center animate-fade-up">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/15 text-primary rounded-full text-xs font-bold w-fit mb-5">
              <Sparkles className="h-3.5 w-3.5" /> 100% FARM FRESH ORGANIC
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.05] mb-4">
              Fresh <span className="text-primary">Organic</span>
              <br />
              for the whole family.
            </h1>
            <p className="text-base text-muted-foreground mb-7 max-w-md">
              Hand-picked produce from local farms, delivered cold and crisp to your door in under
              90 minutes.
            </p>
            <div className="flex items-end gap-3.5 mb-6">
              <span className="text-4xl font-extrabold text-primary leading-none">₹999</span>
              <span className="text-sm text-muted-foreground line-through font-medium mb-1">
                ₹1,499
              </span>
              <span className="px-2.5 py-1 bg-destructive/95 text-destructive-foreground text-[10px] font-bold rounded-full uppercase tracking-wider mb-0.5 shadow-sm">
                SAVE 33%
              </span>
            </div>
            <div className="flex flex-col gap-3 min-[420px]:flex-row">
              <Link
                to="/shop"
                className="gradient-primary text-primary-foreground px-6 py-3.5 rounded-full font-bold flex items-center justify-center gap-2 shadow-glow hover:scale-105 transition-transform sm:px-7"
              >
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/deals"
                className="px-6 py-3.5 rounded-full font-bold bg-card border hover:bg-muted sm:px-7 text-center"
              >
                Explore Deals
              </Link>
            </div>
          </div>
          <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-primary-glow/30 blur-3xl" />
        </div>

        {/* Promo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <PromoCard
            image={baby}
            title="Creamy Fruits"
            subtitle="Baby Jem"
            price="₹499"
            tone="bg-promo-purple"
            shopCat="Fruits"
          />
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 sm:col-span-2 lg:col-span-1">
            <PromoCard
              image={snacks}
              title="Snack Time"
              subtitle="New Arrivals"
              price="₹199"
              tone="bg-promo-orange"
              small
              shopCat="Snacks"
            />
            <PromoCard
              image={dairy}
              title="Fresh Dairy"
              subtitle="Daily Picks"
              price="₹349"
              tone="bg-promo-yellow"
              small
              shopCat="Dairy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PromoCard({
  image,
  title,
  subtitle,
  price,
  tone,
  small,
  shopCat,
}: {
  image: string;
  title: string;
  subtitle: string;
  price: string;
  tone: string;
  small?: boolean;
  shopCat: string;
}) {
  const overlayMap: Record<string, string> = {
    "bg-promo-purple": "from-promo-purple via-promo-purple/90 to-transparent",
    "bg-promo-orange": "from-promo-orange via-promo-orange/90 to-transparent",
    "bg-promo-yellow": "from-promo-yellow via-promo-yellow/90 to-transparent",
  };
  const gradientOverlay = overlayMap[tone] || "from-background via-background/90 to-transparent";

  return (
    <div
      className={`${tone} relative rounded-3xl overflow-hidden ${small ? "p-4 min-h-[170px] sm:min-h-[180px]" : "p-5 min-h-[210px] sm:p-6 sm:min-h-[230px]"} group hover:shadow-float transition-all`}
    >
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-700"
      />
      <div className={`absolute inset-0 bg-gradient-to-r ${gradientOverlay} z-0`} />

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">{subtitle}</p>
          <h3
            className={`${small ? "text-lg" : "text-2xl"} font-extrabold mt-1 leading-tight max-w-[11rem] sm:max-w-[65%]`}
          >
            {title}
          </h3>
          <p className={`${small ? "text-xl" : "text-3xl"} font-extrabold mt-2`}>
            <span className={`${small ? "text-[11px]" : "text-xs"} font-medium opacity-70 mr-1.5`}>
              Only
            </span>
            {price}
          </p>
        </div>
        <Link
          to="/shop"
          search={{ category: shopCat }}
          className={`${small ? "mt-3 px-3 py-1.5 text-[11px] w-fit" : "mt-4 px-4 py-2 text-xs w-fit"} bg-foreground text-background rounded-full font-bold inline-flex items-center gap-1 hover:opacity-90 transition-all`}
        >
          Shop Now <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
