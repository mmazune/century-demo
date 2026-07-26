"use client";

import { MapPin } from "lucide-react";
import { cinemas } from "@/data/cinemas";
import { cn } from "@/lib/utils";
import type { CinemaSlug } from "@/types";

type CinemaSelectorProps = {
  selectedCinema: CinemaSlug;
  onChange: (cinema: CinemaSlug) => void;
  compact?: boolean;
  showLabel?: boolean;
};

export function CinemaSelector({ selectedCinema, onChange, compact = false, showLabel = true }: CinemaSelectorProps) {
  const options = [{ slug: "all" as const, label: "All Cinemas" }, ...cinemas.map((cinema) => ({ slug: cinema.slug, label: cinema.shortLabel }))];

  return (
    <div className={cn("flex flex-wrap items-center gap-2", compact && "gap-1.5")}>
      {showLabel ? (
        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-century-muted">
          <MapPin className="size-4 text-century-red" aria-hidden="true" />
          Choose your cinema
        </span>
      ) : null}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = selectedCinema === option.slug;
          return (
            <button
              key={option.slug}
              type="button"
              onClick={() => onChange(option.slug)}
              className={cn(
                "min-h-10 rounded-full px-4 text-sm font-bold transition-[background-color,color,box-shadow,scale] duration-150 ease-out active:scale-[0.96]",
                active
                  ? "bg-century-red text-white shadow-red"
                  : "bg-century-panel-soft text-century-muted shadow-[0_0_0_1px_var(--century-border)] hover:text-century-text",
                compact && "min-h-9 px-3 text-xs",
              )}
              aria-pressed={active}
            >
              {option.label}
            </button>
          );
        })}
        <button
          type="button"
          disabled
          title="Nearby cinema detection is planned for production."
          className={cn(
            "min-h-10 cursor-not-allowed rounded-full bg-century-panel-soft px-4 text-sm font-bold text-century-dim shadow-[0_0_0_1px_var(--century-border)]",
            compact && "min-h-9 px-3 text-xs",
          )}
        >
          Nearby
        </button>
      </div>
    </div>
  );
}
