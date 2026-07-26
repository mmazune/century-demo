"use client";

import Image from "next/image";
import Link from "next/link";
import { CinemaAvailabilityChips } from "@/components/movie/CinemaAvailabilityChips";
import { FormatBadge } from "@/components/movie/FormatBadge";
import { getShowtimes } from "@/data/showtimes";
import { cn, formatRuntime, getDateOptions } from "@/lib/utils";
import type { CinemaSlug, ResolvedMovie } from "@/types";

export function MovieCard({
  movie,
  selectedCinema,
  priority = false,
  layout = "grid",
}: {
  movie: ResolvedMovie;
  selectedCinema: CinemaSlug;
  priority?: boolean;
  layout?: "grid" | "rail";
}) {
  const href = `/movies/${movie.slug}${selectedCinema !== "all" ? `?cinema=${selectedCinema}` : ""}`;
  const today = getDateOptions(1)[0];
  const todaySessions = getShowtimes(movie.slug, selectedCinema, 0);
  const earliestSession = todaySessions[0];
  const bookingParams = earliestSession
    ? new URLSearchParams({
        movie: movie.slug,
        cinema: earliestSession.cinemaSlug,
        showtime: earliestSession.id,
        date: earliestSession.dateKey ?? today.iso,
        time: earliestSession.time,
        format: earliestSession.format,
      })
    : null;
  const primaryHref = movie.status === "coming-soon" || !bookingParams ? href : `/booking-demo?${bookingParams}`;
  return (
    <article
      className={cn(
        "group min-w-0",
        layout === "rail" ? "w-[212px] flex-none sm:w-[236px] lg:w-[252px]" : "flex h-full w-full max-w-[252px] flex-col justify-self-center",
      )}
    >
      <Link href={href} className="block">
        <div className="relative aspect-[2/3] overflow-hidden rounded-t-xl bg-century-panel shadow-glow outline outline-1 -outline-offset-1 outline-[var(--century-border)] transition-[transform,box-shadow] duration-200 ease-out group-hover:-translate-y-1">
          <Image
            src={movie.posterUrl}
            alt={`${movie.title} poster`}
            fill
            sizes="(max-width: 768px) 212px, 252px"
            className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.04]"
            priority={priority}
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/76 to-transparent" />
          {earliestSession ? (
            <span className="absolute bottom-3 left-3 rounded-full bg-century-yellow px-3 py-1.5 text-[11px] font-extrabold text-black tabular">
              {earliestSession.time}
            </span>
          ) : null}
        </div>
      </Link>
      <div className="relative flex flex-1 flex-col rounded-b-xl border border-t-0 border-[var(--century-border)] bg-century-panel p-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.08)]">
        <div className="absolute inset-x-4 top-0 border-t border-dashed border-[var(--century-border)]" aria-hidden="true" />
        <Link href={href} className="min-h-[2.65rem] font-heading text-base font-extrabold leading-tight text-century-text text-balance hover:text-century-red">
          {movie.title}
        </Link>
        <p className="mt-1 text-xs font-semibold text-century-muted tabular">
          {movie.rating} / {formatRuntime(movie.runtime)}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {movie.formats.slice(0, 3).map((format) => (
            <FormatBadge key={format} format={format} surface="card" size="xs" />
          ))}
        </div>
        <div className="mt-2">
          <CinemaAvailabilityChips cinemaSlugs={movie.cinemas} />
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="rounded-full bg-century-panel-soft px-2.5 py-1 text-[11px] font-bold text-century-muted">
            {earliestSession?.status === "preview" ? "Preview" : earliestSession ? "Today" : "Select date"}
          </span>
          <Link href={primaryHref} className="rounded-full bg-century-yellow px-3 py-1.5 text-[11px] font-extrabold text-black shadow-yellow">
            {movie.status === "coming-soon" ? "Details" : "Book"}
          </Link>
        </div>
      </div>
    </article>
  );
}
