import { cinemas } from "@/data/cinemas";
import type { CinemaSlug } from "@/types";

export function CinemaAvailabilityChips({ cinemaSlugs }: { cinemaSlugs: Exclude<CinemaSlug, "all">[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {cinemaSlugs.map((slug) => {
        const cinema = cinemas.find((item) => item.slug === slug);
        return (
          <span key={slug} className="rounded-full bg-century-panel-soft px-2 py-1 text-[11px] font-semibold text-century-muted shadow-[0_0_0_1px_var(--century-border)]">
            {cinema?.shortLabel ?? slug}
          </span>
        );
      })}
    </div>
  );
}
