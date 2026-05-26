import { CountdownTimer } from "./CountdownTimer";
import { Flame, ArrowRight } from "lucide-react";
import { products } from "@/lib/products";

export function DealsBanner() {
  const target = new Date(Date.now() + 1000 * 60 * 60 * 36);
  const featured = products[0];
  const flash = products[5];

  return (
    <section className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Deal of the day */}
        <div className="relative gradient-purple rounded-3xl p-7 overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Deal of the day</span>
            </div>
            <h3 className="text-3xl font-extrabold leading-tight mb-2 max-w-[60%]">{featured.name}</h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-3xl font-extrabold">${featured.price}</span>
              <span className="text-sm line-through opacity-60">${featured.oldPrice}</span>
            </div>
            <CountdownTimer target={target} />
            <button className="mt-5 bg-foreground text-background px-6 py-2.5 rounded-full font-bold text-sm inline-flex items-center gap-2">
              Grab Deal <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <img src={featured.image} alt="" className="absolute -right-8 -bottom-8 h-64 w-64 object-cover rounded-full animate-float-soft" />
        </div>

        {/* Flash sale */}
        <div className="relative gradient-orange rounded-3xl p-7 overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-1 bg-destructive text-destructive-foreground rounded text-[10px] font-bold uppercase">Flash Sale</span>
              <span className="text-xs font-bold">UP TO -50% OFF</span>
            </div>
            <h3 className="text-3xl font-extrabold leading-tight mb-2 max-w-[60%]">{flash.name}</h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-3xl font-extrabold">${flash.price}</span>
              <span className="text-sm line-through opacity-60">${flash.oldPrice}</span>
            </div>
            <CountdownTimer target={target} />
            <button className="mt-5 bg-foreground text-background px-6 py-2.5 rounded-full font-bold text-sm inline-flex items-center gap-2">
              Shop Flash <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <img src={flash.image} alt="" className="absolute -right-8 -bottom-8 h-64 w-64 object-cover rounded-full animate-float-soft" />
        </div>
      </div>
    </section>
  );
}
