import {
  type BadgeSize,
  type BadgeSurface,
  type BadgeVariant,
  formatBadges,
  getReadableBadgeAsset,
} from "@/data/formatBadges";
import { cn } from "@/lib/utils";
import type { MovieFormat } from "@/types";

const imageSizes: Record<BadgeSize, string> = {
  xs: "h-6 px-2 text-[10px]",
  sm: "h-7 px-2.5 text-[10px]",
  md: "h-9 px-3 text-xs",
  lg: "h-11 px-4 text-sm",
};

const textSizes: Record<BadgeSize, string> = {
  xs: "min-h-6 px-2 text-[10px]",
  sm: "min-h-7 px-2.5 text-[10px]",
  md: "min-h-9 px-3 text-xs",
  lg: "min-h-11 px-4 text-sm",
};

const imgLimits: Record<BadgeSize, string> = {
  xs: "max-h-3.5 max-w-[42px]",
  sm: "max-h-4 max-w-[58px]",
  md: "max-h-5 max-w-[84px]",
  lg: "max-h-7 max-w-[112px]",
};

function containerClass(surface: BadgeSurface, imageTone?: "dark" | "light" | "neutral", needsPill = false) {
  if (surface === "hero") {
    return "bg-black/58 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.18)] backdrop-blur-md";
  }

  if (surface === "dark" || surface === "card") {
    return imageTone === "light"
      ? "bg-[#151211] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)]"
      : "bg-[#211C1A] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.14)]";
  }

  if (needsPill) {
    return "bg-white text-[#171311] shadow-[0_0_0_1px_rgba(33,28,26,0.14)]";
  }

  return "bg-[#F4EFE7] text-[#171311] shadow-[0_0_0_1px_rgba(33,28,26,0.12)]";
}

export function FormatBadge({
  format,
  surface = "card",
  size = "sm",
  variant = "auto",
}: {
  format: MovieFormat;
  surface?: BadgeSurface;
  size?: BadgeSize;
  variant?: BadgeVariant;
}) {
  const badge = formatBadges[format];
  const asset = getReadableBadgeAsset(badge, surface);
  const preferredVariant = surface === "hero" ? badge?.preferredHeroVariant : badge?.preferredCardVariant;
  const shouldUseImage = Boolean(asset) && variant !== "text" && (variant === "image" || preferredVariant === "image" || surface === "light");
  const label = badge?.label ?? format;
  const fallback = badge?.textFallback ?? format;
  const isPremium = badge?.premium || format === "VIP" || format === "Premiere";

  if (shouldUseImage && asset) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-md",
          imageSizes[size],
          containerClass(surface, asset.tone, asset.needsPill),
        )}
        aria-label={label}
        title={label}
      >
        <img src={asset.src} alt="" className={cn("h-auto object-contain", imgLimits[size])} aria-hidden="true" />
        <span className="sr-only">{label}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md font-extrabold uppercase tracking-[0.08em]",
        textSizes[size],
        containerClass(surface, undefined, true),
        isPremium && surface === "light" ? "text-century-red shadow-[0_0_0_1px_rgba(194,25,28,0.22)]" : "",
        isPremium && surface !== "light" ? "text-century-yellow shadow-[0_0_0_1px_rgba(252,210,58,0.20)]" : "",
      )}
      aria-label={label}
      title={label}
    >
      {fallback}
    </span>
  );
}
