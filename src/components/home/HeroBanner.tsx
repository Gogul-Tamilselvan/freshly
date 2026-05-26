import hero from "@/assets/hero-produce.jpg";
import baby from "@/assets/promo-baby.jpg";
import snacks from "@/assets/promo-snacks.jpg";
import dairy from "@/assets/promo-dairy.jpg";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroBanner() {
  return (
    <section className="container mx-auto px-4 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main hero */}
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden gradient-hero min-h-[420px] lg:min-h-[480px] shadow-card">
          <img src={hero} alt="Fresh organic produce" className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90" width={1536} height={1024} />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/40 to-transparent" />
          <div className="relative z-10 p-8 lg:p-14 max-w-xl h-full flex flex-col justify-center animate-fade-up">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/15 text-primary rounded-full text-xs font-bold w-fit mb-5">
              <Sparkles className="h-3.5 w-3.5" /> 100% FARM FRESH ORGANIC
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.05] mb-4">
              Fresh <span className="text-primary">Organic</span><br />for the whole family.
            </h1>
            <p className="text-base text-muted-foreground mb-7 max-w-md">
              Hand-picked produce from local farms, delivered cold and crisp to your door in under 90 minutes.
            </p>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-sm text-muted-foreground line-through">$89.00</span>
              <span className="text-4xl font-extrabold text-primary">$59.00</span>
              <span className="px-2 py-1 bg-destructive text-destructive-foreground text-xs font-bold rounded">SAVE 33%</span>
            </div>
            <div className="flex gap-3">
              <button className="gradient-primary text-primary-foreground px-7 py-3.5 rounded-full font-bold flex items-center gap-2 shadow-glow hover:scale-105 transition-transform">
                Shop Now <ArrowRight className="h-4 w-4" />
              </button>
              <button className="px-7 py-3.5 rounded-full font-bold bg-card border hover:bg-muted">Explore Deals</button>
            </div>
          </div>
          <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-primary-glow/30 blur-3xl" />
        </div>

        {/* Promo grid */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
          <PromoCard image={baby} title="Creamy Fruits" subtitle="Baby Jem" price="$12.99" tone="bg-promo-purple" />
          <div className="grid grid-cols-2 gap-4">
            <PromoCard image={snacks} title="Snack Time" subtitle="New Arrivals" price="$5.99" tone="bg-promo-orange" small />
            <PromoCard image={dairy} title="Fresh Dairy" subtitle="Daily Picks" price="$8.49" tone="bg-promo-yellow" small />
          </div>
        </div>
      </div>
    </section>
  );
}

function PromoCard({ image, title, subtitle, price, tone, small }: { image: string; title: string; subtitle: string; price: string; tone: string; small?: boolean }) {
  return (
    <div className={`${tone} relative rounded-3xl overflow-hidden ${small ? "p-4 min-h-[180px]" : "p-6 min-h-[230px]"} group hover:shadow-float transition-all`}>
      <div className="relative z-10">
        <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">{subtitle}</p>
        <h3 className={`${small ? "text-lg" : "text-2xl"} font-extrabold mt-1 leading-tight max-w-[60%]`}>{title}</h3>
        <p className={`${small ? "text-xs" : "text-sm"} mt-2 opacity-70`}>Only</p>
        <p className={`${small ? "text-xl" : "text-3xl"} font-extrabold`}>{price}</p>
        <button className={`${small ? "mt-2 px-3 py-1.5 text-[11px]" : "mt-3 px-4 py-2 text-xs"} bg-foreground text-background rounded-full font-bold inline-flex items-center gap-1`}>
          Shop Now <ArrowRight className="h-3 w-3" />
        </button>
      </div>
      <img src={image} alt={title} loading="lazy" className={`absolute ${small ? "-bottom-4 -right-4 h-32 w-32" : "-bottom-6 -right-6 h-44 w-44"} object-cover rounded-full group-hover:scale-110 transition-transform duration-500 animate-float-soft`} />
    </div>
  );
}
