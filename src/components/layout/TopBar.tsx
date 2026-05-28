import { MapPin, ChevronDown, Phone } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-foreground text-background text-xs">
      <div className="container mx-auto flex h-9 items-center justify-between px-3 sm:px-4">
        <div className="flex items-center gap-4 overflow-hidden">
          <div className="hidden sm:flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary-glow" />
            <span>
              Deliver to <strong className="text-primary-glow">Pattukottai, Tamil Nadu</strong>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5" />
            <span>+91 94876 12345</span>
          </div>
        </div>
        <div className="flex-1 mx-0 overflow-hidden sm:mx-4">
          <div className="flex whitespace-nowrap animate-marquee gap-12 text-[11px] font-medium">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex gap-12">
                <span>🚚 FREE delivery on orders over ₹499</span>
                <span>🌿 100% organic guarantee</span>
                <span>⚡ Same-day delivery in 90 minutes</span>
                <span>
                  🎁 40% OFF your first 3 orders — code{" "}
                  <strong className="text-primary-glow">FRESH40</strong>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <button className="flex items-center gap-1 hover:text-primary-glow">
            EN <ChevronDown className="h-3 w-3" />
          </button>
          <span className="opacity-30">|</span>
          <button className="flex items-center gap-1 hover:text-primary-glow">
            INR <ChevronDown className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
