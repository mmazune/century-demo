"use client";

import { useMemo, useState } from "react";
import { CinemaSelector } from "@/components/cinema/CinemaSelector";
import { useCinemaPreference } from "@/components/cinema/useCinemaPreference";
import { MovieCard } from "@/components/movie/MovieCard";
import type { CinemaSlug, MovieFormat, MovieStatus, ResolvedMovie } from "@/types";

const statuses: Array<{ label: string; value: MovieStatus | "all" }> = [
  { label: "All", value: "all" },
  { label: "Now Showing", value: "now-showing" },
  { label: "Coming Soon", value: "coming-soon" },
  { label: "Events", value: "special-event" },
];

const formats: Array<MovieFormat | "All"> = ["All", "2D", "3D", "IMAX", "Dolby Atmos", "VIP"];

export function MoviesPageClient({
  movies,
  initialCinema,
  initialFormat = "All",
  initialStatus = "all",
}: {
  movies: ResolvedMovie[];
  initialCinema: CinemaSlug;
  initialFormat?: MovieFormat | "All";
  initialStatus?: MovieStatus | "all";
}) {
  const { selectedCinema, setSelectedCinema } = useCinemaPreference();
  const [cinema, setCinema] = useState<CinemaSlug>(initialCinema);
  const activeCinema = cinema !== "all" ? cinema : selectedCinema;
  const [status, setStatus] = useState<MovieStatus | "all">(initialStatus);
  const [format, setFormat] = useState<MovieFormat | "All">(initialFormat);
  const [query, setQuery] = useState("");

  function updateCinema(nextCinema: CinemaSlug) {
    setCinema(nextCinema);
    setSelectedCinema(nextCinema);
  }

  const filteredMovies = useMemo(
    () =>
      movies.filter((movie) => {
        const cinemaMatch = activeCinema === "all" || movie.cinemas.includes(activeCinema);
        const statusMatch = status === "all" || movie.status === status;
        const formatMatch = format === "All" || movie.formats.includes(format);
        const searchMatch = movie.title.toLowerCase().includes(query.toLowerCase());
        return cinemaMatch && statusMatch && formatMatch && searchMatch;
      }),
    [activeCinema, format, movies, query, status],
  );

  return (
    <>
      <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-heading text-5xl font-extrabold tracking-tight text-century-text text-balance sm:text-7xl">Movies at Century</h1>
          <p className="mt-5 text-lg leading-8 text-century-muted">Browse films, choose a cinema, filter formats, and jump into the demo booking flow.</p>
        </div>

        <section className="mt-10 rounded-2xl border border-[var(--century-border)] bg-century-panel p-4 shadow-glow sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <label className="block">
              <span className="sr-only">Search movies</span>
              <input
                name="movie-search"
                type="search"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search movies"
                className="min-h-12 w-full rounded-full border border-[var(--century-border)] bg-century-panel-soft px-5 text-sm font-semibold text-century-text placeholder:text-century-dim"
              />
            </label>
            <CinemaSelector selectedCinema={activeCinema} onChange={updateCinema} compact />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {statuses.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setStatus(item.value)}
                className={`min-h-10 rounded-full px-4 text-sm font-bold transition-[background-color,color,scale] duration-150 active:scale-[0.96] ${
                  status === item.value ? "bg-century-red text-white" : "bg-century-panel-soft text-century-muted shadow-[0_0_0_1px_var(--century-border)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {formats.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFormat(item)}
                className={`min-h-10 rounded-full px-4 text-sm font-bold transition-[background-color,color,scale] duration-150 active:scale-[0.96] ${
                  format === item ? "bg-century-yellow text-black" : "bg-century-panel-soft text-century-muted shadow-[0_0_0_1px_var(--century-border)]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {filteredMovies.map((movie, index) => (
            <MovieCard key={movie.slug} movie={movie} selectedCinema={activeCinema} priority={index < 4} />
          ))}
        </section>
      </main>
    </>
  );
}
