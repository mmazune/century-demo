import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MoviesPageClient } from "@/components/movie/MoviesPageClient";
import { getResolvedMovies } from "@/lib/resolve-movies";
import type { CinemaSlug, MovieFormat, MovieStatus } from "@/types";

function parseCinema(value: string | undefined): CinemaSlug {
  return value === "acacia" || value === "arena" || value === "metroplex" ? value : "all";
}

function parseFormat(value: string | undefined): MovieFormat | "All" {
  const formats: MovieFormat[] = ["2D", "3D", "IMAX", "Dolby Atmos", "Dolby Vision", "VIP", "Premiere", "Kids", "Subtitled", "Dubbed"];
  return formats.find((format) => format === value) ?? "All";
}

function parseStatus(value: string | undefined): MovieStatus | "all" {
  return value === "now-showing" || value === "coming-soon" || value === "special-event" ? value : "all";
}

export default async function MoviesPage({ searchParams }: { searchParams?: Promise<Record<string, string | undefined>> }) {
  const params = (await searchParams) ?? {};
  const movies = await getResolvedMovies();

  return (
    <>
      <SiteHeader />
      <MoviesPageClient movies={movies} initialCinema={parseCinema(params.cinema)} initialFormat={parseFormat(params.format)} initialStatus={parseStatus(params.status)} />
      <Footer />
    </>
  );
}
