import type { MovieFormat } from "@/types";

export type BadgeSurface = "light" | "dark" | "hero" | "card";
export type BadgeSize = "xs" | "sm" | "md" | "lg";
export type BadgeVariant = "auto" | "image" | "text";
export type BadgeAssetTone = "dark" | "light" | "neutral";
export type BadgeAssetKey =
  | "light"
  | "dark"
  | "horizontal"
  | "vertical"
  | "black"
  | "white"
  | "custom";

export type BadgeImageAsset = {
  src: string;
  tone: BadgeAssetTone;
  orientation?: "horizontal" | "vertical" | "square";
  editableSvg?: boolean;
  needsPill?: boolean;
  note?: string;
};

export type FormatBadgeAsset = {
  label: string;
  shortLabel: string;
  formatKey: MovieFormat;
  lightModeAsset?: string;
  darkModeAsset?: string;
  horizontalAsset?: string;
  verticalAsset?: string;
  textFallback: string;
  preferredCardVariant: BadgeVariant;
  preferredHeroVariant: BadgeVariant;
  premium?: boolean;
  assets: Partial<Record<BadgeAssetKey, BadgeImageAsset>>;
};

const official = "/assets/badges/official";
const custom = "/assets/badges/custom";

export const formatBadges: Record<MovieFormat, FormatBadgeAsset> = {
  "2D": {
    label: "2D",
    shortLabel: "2D",
    formatKey: "2D",
    lightModeAsset: `${official}/format-2d.png`,
    textFallback: "2D",
    preferredCardVariant: "text",
    preferredHeroVariant: "image",
    assets: {
      light: {
        src: `${official}/format-2d.png`,
        tone: "dark",
        orientation: "square",
        needsPill: true,
        note: "Black PNG; use directly on light surfaces and text fallback on dark surfaces.",
      },
    },
  },
  "3D": {
    label: "3D",
    shortLabel: "3D",
    formatKey: "3D",
    lightModeAsset: `${official}/format-3d.svg`,
    textFallback: "3D",
    preferredCardVariant: "text",
    preferredHeroVariant: "image",
    assets: {
      light: {
        src: `${official}/format-3d.svg`,
        tone: "dark",
        orientation: "square",
        editableSvg: false,
        note: "Original black-line SVG preserved; dark surfaces use text fallback for contrast.",
      },
    },
  },
  IMAX: {
    label: "IMAX",
    shortLabel: "IMAX",
    formatKey: "IMAX",
    lightModeAsset: `${official}/imax.png`,
    textFallback: "IMAX",
    preferredCardVariant: "text",
    preferredHeroVariant: "image",
    premium: true,
    assets: {
      light: {
        src: `${official}/imax.png`,
        tone: "dark",
        orientation: "square",
        needsPill: true,
        note: "Black PNG; text fallback is safer on dark card and hero surfaces.",
      },
    },
  },
  "Dolby Atmos": {
    label: "Dolby Atmos",
    shortLabel: "Atmos",
    formatKey: "Dolby Atmos",
    lightModeAsset: `${official}/dolby-atmos-horizontal.png`,
    horizontalAsset: `${official}/dolby-atmos-horizontal.png`,
    verticalAsset: `${official}/dolby-atmos-vertical.png`,
    textFallback: "Dolby Atmos",
    preferredCardVariant: "text",
    preferredHeroVariant: "text",
    premium: true,
    assets: {
      horizontal: {
        src: `${official}/dolby-atmos-horizontal.png`,
        tone: "dark",
        orientation: "horizontal",
        needsPill: true,
        note: "Official black horizontal PNG; readable on light backgrounds only.",
      },
      vertical: {
        src: `${official}/dolby-atmos-vertical.png`,
        tone: "dark",
        orientation: "vertical",
        needsPill: true,
        note: "Official black vertical PNG; readable on light backgrounds only.",
      },
    },
  },
  "Dolby Vision": {
    label: "Dolby Vision",
    shortLabel: "Vision",
    formatKey: "Dolby Vision",
    lightModeAsset: `${official}/dolby-vision-black.png`,
    darkModeAsset: `${official}/dolby-vision-white.png`,
    horizontalAsset: `${official}/dolby-vision-horizontal.png`,
    verticalAsset: `${official}/dolby-vision-vertical.png`,
    textFallback: "Dolby Vision",
    preferredCardVariant: "image",
    preferredHeroVariant: "image",
    premium: true,
    assets: {
      black: {
        src: `${official}/dolby-vision-black.png`,
        tone: "dark",
        orientation: "square",
        needsPill: true,
        note: "Official black Dolby Vision mark for light/off-white surfaces.",
      },
      white: {
        src: `${official}/dolby-vision-white.png`,
        tone: "light",
        orientation: "square",
        needsPill: true,
        note: "Official white Dolby Vision mark for dark, card, and hero surfaces.",
      },
      horizontal: {
        src: `${official}/dolby-vision-horizontal.png`,
        tone: "dark",
        orientation: "horizontal",
        needsPill: true,
        note: "Black horizontal PNG; light surfaces only.",
      },
      vertical: {
        src: `${official}/dolby-vision-vertical.png`,
        tone: "dark",
        orientation: "vertical",
        needsPill: true,
        note: "Black vertical PNG; light surfaces only.",
      },
    },
  },
  VIP: {
    label: "VIP",
    shortLabel: "VIP",
    formatKey: "VIP",
    lightModeAsset: `${custom}/format-vip.svg`,
    darkModeAsset: `${custom}/format-vip.svg`,
    textFallback: "VIP",
    preferredCardVariant: "text",
    preferredHeroVariant: "text",
    premium: true,
    assets: {
      custom: { src: `${custom}/format-vip.svg`, tone: "neutral", orientation: "horizontal", editableSvg: true },
    },
  },
  Premiere: {
    label: "Premiere",
    shortLabel: "Premiere",
    formatKey: "Premiere",
    lightModeAsset: `${custom}/format-premiere.svg`,
    darkModeAsset: `${custom}/format-premiere.svg`,
    textFallback: "Premiere",
    preferredCardVariant: "text",
    preferredHeroVariant: "text",
    premium: true,
    assets: {
      custom: { src: `${custom}/format-premiere.svg`, tone: "neutral", orientation: "horizontal", editableSvg: true },
    },
  },
  Kids: {
    label: "Kids",
    shortLabel: "Kids",
    formatKey: "Kids",
    lightModeAsset: `${custom}/format-kids.svg`,
    darkModeAsset: `${custom}/format-kids.svg`,
    textFallback: "Kids",
    preferredCardVariant: "text",
    preferredHeroVariant: "text",
    assets: {
      custom: { src: `${custom}/format-kids.svg`, tone: "neutral", orientation: "horizontal", editableSvg: true },
    },
  },
  Subtitled: {
    label: "Subtitled",
    shortLabel: "Subtitled",
    formatKey: "Subtitled",
    lightModeAsset: `${custom}/format-subtitled.svg`,
    darkModeAsset: `${custom}/format-subtitled.svg`,
    textFallback: "Subtitled",
    preferredCardVariant: "text",
    preferredHeroVariant: "text",
    assets: {
      custom: { src: `${custom}/format-subtitled.svg`, tone: "neutral", orientation: "horizontal", editableSvg: true },
    },
  },
  Dubbed: {
    label: "Dubbed",
    shortLabel: "Dubbed",
    formatKey: "Dubbed",
    lightModeAsset: `${custom}/format-dubbed.svg`,
    darkModeAsset: `${custom}/format-dubbed.svg`,
    textFallback: "Dubbed",
    preferredCardVariant: "text",
    preferredHeroVariant: "text",
    assets: {
      custom: { src: `${custom}/format-dubbed.svg`, tone: "neutral", orientation: "horizontal", editableSvg: true },
    },
  },
};

export function getReadableBadgeAsset(badge: FormatBadgeAsset | undefined, surface: BadgeSurface) {
  if (!badge) return undefined;

  if (surface === "light") {
    return badge.assets.black ?? badge.assets.horizontal ?? badge.assets.light ?? badge.assets.custom;
  }

  if (surface === "hero") {
    return badge.assets.white ?? badge.assets.dark ?? badge.assets.custom;
  }

  if (surface === "card") {
    return badge.assets.white ?? badge.assets.dark ?? (badge.preferredCardVariant === "image" ? badge.assets.custom : undefined);
  }

  return badge.assets.white ?? badge.assets.dark ?? badge.assets.custom;
}
