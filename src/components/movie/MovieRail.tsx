"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MovieCard } from "@/components/movie/MovieCard";
import { cinemas } from "@/data/cinemas";
import type { CinemaSlug, ResolvedMovie } from "@/types";

export function MovieRail({
  title,
  movies,
  selectedCinema,
}: {
  title: string;
  movies: ResolvedMovie[];
  selectedCinema: CinemaSlug;
}) {
  if (!movies.length) {
    return null;
  }

  const cinemaLabel = selectedCinema === "all" ? "All Kampala cinemas" : (cinemas.find((cinema) => cinema.slug === selectedCinema)?.displayName ?? "Selected cinema");

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--century-border)] bg-century-charcoal p-4 shadow-glow [contain:inline-size] sm:p-6">
      <div className="mb-5 flex flex-col gap-3 border-b border-[var(--century-border)] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-century-red">{cinemaLabel} / Today</p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-century-text sm:text-3xl">{title}</h2>
        </div>
        <Link href="/movies" className="inline-flex min-h-10 w-fit items-center gap-2 rounded-full bg-century-panel px-4 text-sm font-bold text-century-muted shadow-[0_0_0_1px_var(--century-border)] hover:text-century-red">
          View all <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="no-scrollbar flex w-full min-w-0 max-w-full gap-4 overflow-x-auto pb-4">
        {movies.map((movie) => (
          <MovieCard key={movie.slug} movie={movie} selectedCinema={selectedCinema} layout="rail" />
        ))}
      </div>
    </section>
  );
}
