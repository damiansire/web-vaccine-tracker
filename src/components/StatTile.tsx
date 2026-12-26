import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatTileProps {
  label: string;
  value: ReactNode;
  hint?: string | undefined;
  className?: string;
}

/** KPI chico: figura en mono tabular + etiqueta. Única forma de mostrar un
 * número destacado en toda la app — no inventar una variante por página. */
export function StatTile({ label, value, hint, className }: StatTileProps) {
  // On a phone the figure is sized from the width of its card. The longest one in the
  // dataset (China's total doses, 13 characters of 0.6em) is 7.8em wide, so at 12cqi it
  // takes 94% of the room inside the padding. It does not depend on the figure itself: the
  // cards of a page have the same width, so they all get the same size.
  return (
    <div
      className={cn(
        "@container flex flex-col gap-1 rounded-lg border border-border bg-surface/60 px-4 py-3",
        className,
      )}
    >
      <span className="text-xs tracking-wide text-muted-foreground uppercase">{label}</span>
      <span className="tabular text-[length:min(1.5rem,12cqi)] leading-none font-medium text-foreground sm:text-2xl">{value}</span>
      {hint ? <span className="text-xs text-ink-muted">{hint}</span> : null}
    </div>
  );
}
