import app from "@/assets/app-mockup.jpg";
import { Apple, Play, QrCode } from "lucide-react";

export function AppPromo() {
  return (
    <section className="container mx-auto px-4 py-10">
      <div className="gradient-hero rounded-3xl p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-xs font-bold text-primary uppercase tracking-wider mb-3">📱 Mobile shopping</p>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Get the <span className="text-primary">Freshly app</span> for exclusive deals
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md">
            Track orders in real-time, scan to reorder, and unlock app-only discounts up to 30% off.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button className="bg-foreground text-background px-5 py-3 rounded-2xl flex items-center gap-2.5">
              <Apple className="h-6 w-6" />
              <div className="text-left leading-tight">
                <p className="text-[10px] opacity-70">Download on the</p>
                <p className="font-bold">App Store</p>
              </div>
            </button>
            <button className="bg-foreground text-background px-5 py-3 rounded-2xl flex items-center gap-2.5">
              <Play className="h-6 w-6 fill-background" />
              <div className="text-left leading-tight">
                <p className="text-[10px] opacity-70">Get it on</p>
                <p className="font-bold">Google Play</p>
              </div>
            </button>
            <div className="hidden sm:flex items-center gap-2 ml-2 px-3 py-2 bg-card rounded-2xl border">
              <div className="h-12 w-12 bg-foreground rounded-lg flex items-center justify-center">
                <QrCode className="h-8 w-8 text-background" />
              </div>
              <div className="leading-tight">
                <p className="text-[10px] text-muted-foreground">Scan to</p>
                <p className="text-sm font-bold">Download</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-primary-glow/30 blur-3xl animate-float-soft" />
          <img src={app} alt="Freshly mobile app" loading="lazy" className="relative w-full max-w-md mx-auto animate-float-soft" />
        </div>
      </div>
    </section>
  );
}
