import { CountdownTimer } from "./CountdownTimer";
import { Flame, ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { useCart } from "@/lib/store";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";

export function DealsBanner() {
  const target = new Date(Date.now() + 1000 * 60 * 60 * 36);
  const featured = products[0];
  const flash = products[5];
  const { addItem } = useCart();

  return (
    <section className="container mx-auto px-3 py-10 sm:px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Deal of the day */}
        <div className="relative rounded-3xl overflow-hidden p-5 sm:p-7 group shadow-card min-h-[360px] sm:min-h-[300px]">
          <img
            src={featured.image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-bottom sm:object-right group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-promo-purple via-promo-purple/95 to-promo-purple/20 sm:bg-gradient-to-r sm:from-promo-purple sm:via-promo-purple/90 sm:to-transparent z-0" />

          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3 text-foreground">
                <Flame className="h-5 w-5 animate-pulse text-destructive" />
                <span className="text-xs font-bold uppercase tracking-wider">Deal of the day</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2 max-w-[17rem] sm:max-w-[60%]">
                {featured.name}
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-extrabold text-primary">
                  ₹{featured.price.toLocaleString("en-IN")}
                </span>
                <span className="text-sm line-through opacity-60">
                  ₹{featured.oldPrice?.toLocaleString("en-IN")}
                </span>
              </div>
              <CountdownTimer target={target} compact />
            </div>
            <div className="flex gap-2 mt-5">
              <button
                onClick={() => { addItem(featured, 1); toast.success(`${featured.name} added to cart`); }}
                className="gradient-primary text-primary-foreground shadow-soft hover:shadow-glow hover:opacity-95 px-6 py-2.5 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-all"
              >
                Grab Deal <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/product/$id"
                params={{ id: featured.id }}
                className="bg-background/20 text-foreground px-4 py-2.5 rounded-full font-bold text-sm inline-flex items-center hover:bg-background/40 transition-all"
              >
                View
              </Link>
            </div>
          </div>
        </div>

        {/* Flash sale */}
        <div className="relative rounded-3xl overflow-hidden p-5 sm:p-7 group shadow-card min-h-[360px] sm:min-h-[300px]">
          <img
            src={flash.image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-bottom sm:object-right group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-promo-orange via-promo-orange/95 to-promo-orange/20 sm:bg-gradient-to-r sm:from-promo-orange sm:via-promo-orange/90 sm:to-transparent z-0" />

          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3 text-foreground">
                <span className="px-2 py-1 bg-destructive text-destructive-foreground rounded text-[10px] font-bold uppercase shadow-sm">
                  Flash Sale
                </span>
                <span className="text-xs font-bold">UP TO -50% OFF</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2 max-w-[17rem] sm:max-w-[60%]">
                {flash.name}
              </h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-extrabold text-primary">
                  ₹{flash.price.toLocaleString("en-IN")}
                </span>
                <span className="text-sm line-through opacity-60">
                  ₹{flash.oldPrice?.toLocaleString("en-IN")}
                </span>
              </div>
              <CountdownTimer target={target} compact />
            </div>
            <div className="flex gap-2 mt-5">
              <button
                onClick={() => { addItem(flash, 1); toast.success(`${flash.name} added to cart`); }}
                className="gradient-primary text-primary-foreground shadow-soft hover:shadow-glow hover:opacity-95 px-6 py-2.5 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-all"
              >
                Shop Flash <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/product/$id"
                params={{ id: flash.id }}
                className="bg-background/20 text-foreground px-4 py-2.5 rounded-full font-bold text-sm inline-flex items-center hover:bg-background/40 transition-all"
              >
                View
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
