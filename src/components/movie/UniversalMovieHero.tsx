"use client";

import Image from "next/image";
import Link from "next/link";
import { BookmarkPlus, Star } from "lucide-react";
import { useState } from "react";
import { CinemaSelector } from "@/components/cinema/CinemaSelector";
import { FormatBadge } from "@/components/movie/FormatBadge";
import { TrailerPlayButton } from "@/components/movie/TrailerPlayButton";
import { cinemas } from "@/data/cinemas";
import { getShowtimes } from "@/data/showtimes";
import { cinemaQuery, formatReleaseDate, formatRuntime, getDateOptions } from "@/lib/utils";
import type { CinemaSlug, ResolvedMovie, Showtime } from "@/types";

type UniversalMovieHeroProps = {
  movie: ResolvedMovie;
  mode: "home" | "detail";
  selectedDate: number;
  selectedCinema: CinemaSlug;
  onDateChange: (dayOffset: number) => void;
  onCinemaChange: (cinema: CinemaSlug) => void;
  onTrailerOpen: () => void;
  showBookingPanel?: boolean;
};

function sessionQuery(movie: ResolvedMovie, session: Showtime | undefined, dateIso: string, selectedCinema: CinemaSlug) {
  const params = new URLSearchParams({
    movie: movie.slug,
    cinema: session?.cinemaSlug ?? (selectedCinema === "all" ? movie.cinemas[0] : selectedCinema),
    date: session?.dateKey ?? dateIso,
  });

  if (session) {
    params.set("showtime", session.id);
    params.set("time", session.time);
    params.set("format", session.format);
  }

  return params;
}

function SessionPill({ session }: { session: Showtime }) {
  const cinema = cinemas.find((item) => item.slug === session.cinemaSlug);
  const statusLabel =
    session.status === "preview" ? "Preview" : session.status === "selling-fast" ? "Selling fast" : session.status === "sold-out" ? "Sold out" : "Available";

  return (
    <div className="min-w-[228px] rounded-xl bg-century-panel-soft p-4 shadow-[0_0_0_1px_var(--century-border)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-heading text-lg font-extrabold text-century-text">{session.time}</p>
          <p className="mt-1 text-xs font-bold text-century-muted">{cinema?.shortLabel ?? session.cinemaSlug} / {session.screen}</p>
        </div>
        <span className="rounded-full bg-century-yellow px-2.5 py-1 text-[10px] font-extrabold text-black">{session.format}</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 text-xs font-bold text-century-muted">
        <span>{statusLabel}</span>
        <span className="tabular">UGX {session.price.toLocaleString()}</span>
      </div>
    </div>
  );
}

export function UniversalMovieHero({
  movie,
  mode,
  selectedDate,
  selectedCinema,
  onDateChange,
  onCinemaChange,
  onTrailerOpen,
  showBookingPanel = true,
}: UniversalMovieHeroProps) {
  const [demoMessage, setDemoMessage] = useState("");
  const dateOptions = getDateOptions(7);
  const selectedDateOption = dateOptions[selectedDate] ?? dateOptions[0];
  const sessions = getShowtimes(movie.slug, selectedCinema, selectedDateOption.dayOffset);
  const firstBookableSession = sessions.find((session) => session.status !== "sold-out") ?? sessions[0];
  const bookingParams = sessionQuery(movie, firstBookableSession, selectedDateOption.iso, selectedCinema);
  const bookingHref = firstBookableSession ? `/booking-demo?${bookingParams}` : `/movies/${movie.slug}${cinemaQuery(selectedCinema)}`;
  const heroHeight = mode === "home" ? "min-h-[840px]" : "min-h-[820px]";

  return (
    <section className={`relative ${heroHeight} overflow-hidden pt-24`}>
      <div className="absolute inset-0">
        <Image
          src={movie.backdropUrl}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: movie.heroFocalPoint }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/38" />
        <div className="absolute inset-0 opacity-90" style={{ background: movie.theme.wash }} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,5,5,0.96)_0%,rgba(10,8,8,0.82)_34%,rgba(10,8,8,0.34)_68%,rgba(10,8,8,0.08)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[34rem] bg-[linear-gradient(0deg,var(--century-black)_0%,rgba(9,7,6,0.76)_42%,rgba(9,7,6,0)_100%)]" />
      </div>

      <div className="relative mx-auto grid max-w-[1440px] gap-8 px-4 pb-32 pt-16 sm:px-6 lg:min-h-[560px] lg:grid-cols-[minmax(0,640px)_1fr] lg:items-center lg:px-8">
        <div className="max-w-2xl">
          {movie.logoUrl ? (
            <Image
              src={movie.logoUrl}
              alt={movie.title}
              width={600}
              height={210}
              className="mb-5 h-auto max-h-44 w-auto max-w-full object-contain object-left drop-shadow-[0_18px_35px_rgba(0,0,0,0.58)]"
              priority
            />
          ) : (
            <h1 className="font-heading text-5xl font-extrabold leading-[0.95] tracking-tight text-white text-balance drop-shadow-[0_18px_35px_rgba(0,0,0,0.58)] sm:text-7xl">
              {movie.title}
            </h1>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-bold text-white tabular">
            <span className="rounded-full bg-white/[0.11] px-3 py-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.14)]">{movie.rating}</span>
            <span>{formatRuntime(movie.runtime)}</span>
            <span className="text-white/45">/</span>
            <span>{movie.genres.slice(0, mode === "home" ? 2 : 3).join(" / ")}</span>
            {mode === "detail" ? (
              <>
                <span className="text-white/45">/</span>
                <span>{formatReleaseDate(movie.releaseDate)}</span>
              </>
            ) : null}
          </div>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#f1e8de] text-pretty">{movie.overview}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {movie.formats.map((format) => (
              <FormatBadge key={format} format={format} surface="hero" size="md" />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={bookingHref}
              className="inline-flex min-h-12 items-center rounded-full bg-century-yellow px-6 text-sm font-extrabold text-black shadow-yellow transition-[background-color,transform] duration-150 active:scale-[0.96]"
            >
              {firstBookableSession?.status === "preview" ? "Preview booking" : "Book now"}
            </Link>
            <TrailerPlayButton movieTitle={movie.title} onClick={onTrailerOpen} showLabel size="md" label="Watch trailer" />
            {mode === "home" ? (
              <Link
                href={`/movies/${movie.slug}${cinemaQuery(selectedCinema)}`}
                className="inline-flex min-h-12 items-center rounded-full bg-white/[0.09] px-5 text-sm font-extrabold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.15)] transition-[background-color,transform] duration-150 active:scale-[0.96]"
              >
                Info, trailers & details
              </Link>
            ) : null}
            <button
              type="button"
              onClick={() => setDemoMessage(`${movie.title} added to your demo watchlist.`)}
              className="grid size-12 place-items-center rounded-full bg-white/[0.09] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.15)] transition-[background-color,transform] duration-150 hover:bg-white/[0.14] active:scale-[0.96]"
              aria-label={`Add ${movie.title} to watchlist`}
            >
              <BookmarkPlus className="size-5" aria-hidden="true" />
            </button>
            {mode === "detail" ? (
              <button
                type="button"
                onClick={() => setDemoMessage(`Thanks for rating ${movie.title}. Ratings are demo-only in this preview.`)}
                className="grid size-12 place-items-center rounded-full bg-white/[0.09] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.15)] transition-[background-color,transform] duration-150 hover:bg-white/[0.14] active:scale-[0.96]"
                aria-label={`Rate ${movie.title}`}
              >
                <Star className="size-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
          {demoMessage ? (
            <p className="mt-4 w-fit rounded-full bg-black/46 px-4 py-2 text-sm font-bold text-[#f5eadf] shadow-[0_0_0_1px_rgba(255,255,255,0.14)]" aria-live="polite">
              {demoMessage}
            </p>
          ) : null}
        </div>

        <div className="hidden items-center justify-center gap-10 lg:flex">
          <div className="relative aspect-[2/3] w-[250px] overflow-hidden rounded-2xl bg-[#12100f] shadow-[0_28px_80px_rgba(0,0,0,0.46)] outline outline-1 -outline-offset-1 outline-white/15 xl:w-[290px]">
            <Image
              src={movie.posterUrl}
              alt={`${movie.title} poster`}
              fill
              sizes="290px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {showBookingPanel ? (
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="-mt-24 overflow-hidden rounded-2xl border border-[var(--century-border)] bg-century-panel shadow-glow backdrop-blur-md">
            <div className="flex flex-col gap-3 border-b border-[var(--century-border)] bg-century-panel-soft/70 p-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto">
                {dateOptions.map((date) => (
                  <button
                    key={date.iso}
                    type="button"
                    onClick={() => onDateChange(date.dayOffset)}
                    className={`min-h-11 flex-none rounded-full px-5 text-sm font-extrabold tabular transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${
                      selectedDateOption.dayOffset === date.dayOffset
                        ? "bg-century-yellow text-black shadow-yellow"
                        : "bg-century-panel text-century-muted shadow-[0_0_0_1px_var(--century-border)] hover:text-century-red"
                    }`}
                  >
                    {date.label}
                  </button>
                ))}
              </div>
              <Link
                href={`/movies/${movie.slug}${cinemaQuery(selectedCinema)}`}
                className="inline-flex min-h-11 flex-none items-center justify-center rounded-full bg-century-panel px-4 text-sm font-extrabold text-century-red shadow-[0_0_0_1px_var(--century-border)] transition-[transform] duration-150 active:scale-[0.96]"
              >
                Movie details
              </Link>
            </div>

            <div className="p-4 sm:p-5">
              <CinemaSelector selectedCinema={selectedCinema} onChange={onCinemaChange} />
              <div className="mt-5 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-century-text">Sessions for {selectedDateOption.label}</h2>
                  <p className="mt-1 text-sm text-century-muted">
                    {selectedCinema === "all" ? "All Cinemas aggregates Acacia, Arena, and Metroplex." : "Change cinema or date without losing your booking path."}
                  </p>
                </div>
                <Link
                  href={bookingHref}
                  className="inline-flex min-h-11 w-fit items-center rounded-full bg-century-red px-5 text-sm font-extrabold text-white shadow-red transition-[transform] duration-150 active:scale-[0.96]"
                >
                  Continue to seats
                </Link>
              </div>
              {sessions.length ? (
                <div className="no-scrollbar mt-5 flex gap-3 overflow-x-auto pb-2">
                  {sessions.map((session) => (
                    <Link key={session.id} href={`/booking-demo?${sessionQuery(movie, session, selectedDateOption.iso, selectedCinema)}`} className="block">
                      <SessionPill session={session} />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-xl bg-century-panel-soft p-5 text-century-muted shadow-[0_0_0_1px_var(--century-border)]">
                  <p className="font-bold text-century-text">Preview details available.</p>
                  <p className="mt-2">This title is not bookable for the selected demo path yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
