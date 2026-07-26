"use client";

import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

type TrailerPlayButtonProps = {
  movieTitle: string;
  onClick: () => void;
  size?: "sm" | "md" | "lg" | "xl";
  showLabel?: boolean;
  label?: string;
  className?: string;
};

const sizeClasses = {
  sm: {
    button: "size-9",
    icon: "size-3.5",
    ring: "shadow-[0_0_0_1px_rgba(252,210,58,0.55),0_10px_24px_rgba(125,16,18,0.20)]",
  },
  md: {
    button: "size-11",
    icon: "size-4",
    ring: "shadow-[0_0_0_1px_rgba(252,210,58,0.55),0_14px_34px_rgba(125,16,18,0.24)]",
  },
  lg: {
    button: "size-16",
    icon: "size-6",
    ring: "shadow-[0_0_0_1px_rgba(252,210,58,0.62),0_20px_52px_rgba(0,0,0,0.38),0_0_34px_rgba(252,210,58,0.16)]",
  },
  xl: {
    button: "size-24",
    icon: "size-10",
    ring: "shadow-[0_0_0_1px_rgba(252,210,58,0.68),0_28px_76px_rgba(0,0,0,0.48),0_0_48px_rgba(252,210,58,0.18)]",
  },
} as const;

export function TrailerPlayButton({
  movieTitle,
  onClick,
  size = "md",
  showLabel = false,
  label = "Watch trailer",
  className,
}: TrailerPlayButtonProps) {
  const sizes = sizeClasses[size];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Watch trailer for ${movieTitle}`}
      className={cn(
        "group inline-flex min-h-10 items-center gap-3 rounded-full font-extrabold text-white transition-[background-color,box-shadow,transform] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-century-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-[0.96]",
        showLabel
          ? "bg-black/52 py-1.5 pl-1.5 pr-5 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_14px_34px_rgba(0,0,0,0.22)] backdrop-blur-md hover:-translate-y-0.5 hover:bg-black/68 hover:shadow-[0_0_0_1px_rgba(252,210,58,0.38),0_18px_44px_rgba(0,0,0,0.28)]"
          : "",
        className,
      )}
    >
      <span
        className={cn(
          "relative grid flex-none place-items-center rounded-full bg-[linear-gradient(145deg,#7d1012,#c2191c_58%,#e3292d)] text-century-yellow transition-[transform,box-shadow] duration-200 ease-out group-hover:scale-[1.04] group-hover:shadow-[0_0_0_1px_rgba(252,210,58,0.82),0_0_34px_rgba(252,210,58,0.24)]",
          sizes.button,
          sizes.ring,
        )}
      >
        <span className="absolute inset-1 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-12px_22px_rgba(0,0,0,0.24)]" aria-hidden="true" />
        <Play className={cn("relative ml-0.5 fill-current text-[#fff7cb]", sizes.icon)} aria-hidden="true" />
      </span>
      {showLabel ? <span>{label}</span> : null}
    </button>
  );
}
