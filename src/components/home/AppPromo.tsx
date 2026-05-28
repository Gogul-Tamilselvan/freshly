import app from "@/assets/app-mockup.jpg";
import { Apple, BellRing, Play, QrCode, ScanLine, ShoppingBag } from "lucide-react";

export function AppPromo() {
  return (
    <section className="container mx-auto px-3 py-12 sm:px-4">
      <div className="relative overflow-hidden rounded-[2rem] bg-foreground text-background shadow-float">
        <div className="absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(circle_at_70%_40%,color-mix(in_oklab,var(--primary-glow)_52%,transparent),transparent_36%),linear-gradient(135deg,color-mix(in_oklab,var(--primary)_28%,transparent),transparent_58%)]" />
        <div className="absolute bottom-0 left-8 right-8 h-px bg-background/15" />

        <div className="relative grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:p-12">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-background/15 bg-background/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-glow">
              <ShoppingBag className="h-3.5 w-3.5" />
              Mobile shopping
            </div>

            <h2 className="max-w-lg text-2xl font-extrabold leading-tight min-[380px]:text-3xl sm:text-4xl lg:text-5xl">
              Get the <span className="text-primary">Freshly app</span> for exclusive deals
            </h2>

            <p className="mt-4 max-w-md text-sm leading-6 text-background/70 sm:text-base">
              Track orders in real time, scan your pantry to reorder, and unlock app-only discounts
              up to 30% off.
            </p>

            <div className="mt-6 grid gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center">
              <StoreButton
                icon={<Apple className="h-6 w-6" />}
                eyebrow="Download on the"
                label="App Store"
              />
              <StoreButton
                icon={<Play className="h-6 w-6 fill-current" />}
                eyebrow="Get it on"
                label="Google Play"
              />

              <div className="hidden items-center gap-3 rounded-2xl border border-background/15 bg-background/10 px-3 py-2 sm:flex">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background text-foreground">
                  <QrCode className="h-7 w-7" />
                </div>
                <div className="leading-tight">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-background/55">
                    Scan to
                  </p>
                  <p className="text-sm font-bold">Download</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-background/75">
              <span className="rounded-full bg-background/10 px-3 py-1.5">90-min delivery</span>
              <span className="rounded-full bg-background/10 px-3 py-1.5">Live order tracking</span>
              <span className="rounded-full bg-background/10 px-3 py-1.5">Fresh deals daily</span>
            </div>
          </div>

          <div className="relative min-h-[280px] sm:min-h-[390px]">
            <div className="absolute inset-0 rounded-[2rem] border border-background/15 bg-background/8 backdrop-blur-sm" />
            <div className="absolute left-6 top-7 z-10 hidden rounded-2xl border border-background/15 bg-foreground/80 px-4 py-3 shadow-card backdrop-blur sm:flex sm:items-center sm:gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <BellRing className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold">Order arriving</p>
                <p className="text-[11px] text-background/60">12 minutes away</p>
              </div>
            </div>

            <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center gap-3 rounded-2xl border border-background/15 bg-background px-4 py-3 text-foreground shadow-card sm:left-auto sm:bottom-7 sm:right-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background">
                <ScanLine className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold">Scan & reorder</p>
                <p className="text-[11px] text-muted-foreground">2 taps to checkout</p>
              </div>
            </div>

            <div className="absolute inset-4 overflow-hidden rounded-[1.5rem] sm:inset-6">
              <img
                src={app}
                alt="Freshly mobile app"
                loading="lazy"
                className="h-full w-full scale-110 object-cover object-center opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-foreground/5 to-foreground/35" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-foreground/45 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StoreButton({
  icon,
  eyebrow,
  label,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  label: string;
}) {
  return (
    <button className="flex min-h-14 w-full items-center gap-2.5 rounded-2xl bg-background px-4 py-2.5 text-left text-foreground shadow-soft transition-transform hover:-translate-y-0.5 sm:w-auto">
      {icon}
      <span className="leading-tight">
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {eyebrow}
        </span>
        <span className="block text-sm font-extrabold">{label}</span>
      </span>
    </button>
  );
}
