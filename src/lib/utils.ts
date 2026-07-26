import type { CinemaSlug } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatRuntime(minutes: number | null | undefined) {
  if (!minutes) return "Runtime TBC";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (!hours) return `${mins}m`;
  return `${hours}h ${mins.toString().padStart(2, "0")}m`;
}

export function formatReleaseDate(value: string) {
  if (!value) return "Release date TBC";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

export function getDateOptions(count = 7) {
  const formatter = new Intl.DateTimeFormat("en-US", { weekday: "short", day: "numeric" });
  return Array.from({ length: count }, (_, dayOffset) => {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    const iso = date.toISOString().slice(0, 10);
    const label = dayOffset === 0 ? "Today" : dayOffset === 1 ? "Tomorrow" : formatter.format(date);
    return { dayOffset, iso, label };
  });
}

export function cinemaQuery(cinema: CinemaSlug) {
  return cinema === "all" ? "" : `?cinema=${cinema}`;
}
