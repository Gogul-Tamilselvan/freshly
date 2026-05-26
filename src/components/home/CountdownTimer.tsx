import { useEffect, useState } from "react";

export function CountdownTimer({ target, compact }: { target: Date; compact?: boolean }) {
  const [t, setT] = useState(() => diff(target));
  useEffect(() => {
    const i = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(i);
  }, [target]);

  const items: [string, number][] = [["Days", t.d], ["Hrs", t.h], ["Min", t.m], ["Sec", t.s]];

  return (
    <div className="flex items-center gap-1.5">
      {items.map(([label, val], i) => (
        <div key={label} className="flex items-center gap-1.5">
          <div className={`${compact ? "min-w-[36px] py-1 text-xs" : "min-w-[52px] py-2 text-base"} px-1 bg-foreground text-background rounded-lg font-extrabold text-center tabular-nums leading-none`}>
            {String(val).padStart(2, "0")}
            <div className={`${compact ? "text-[8px]" : "text-[9px]"} font-medium opacity-70 mt-0.5`}>{label}</div>
          </div>
          {i < items.length - 1 && <span className="text-foreground font-bold">:</span>}
        </div>
      ))}
    </div>
  );
}

function diff(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return { d, h, m, s };
}
