import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MovieDetailClient } from "@/components/movie/MovieDetailClient";
import { centuryMovies } from "@/data/century-movies";
import { getResolvedMovie } from "@/lib/resolve-movies";
import type { CinemaSlug } from "@/types";

function parseCinema(value: string | undefined): CinemaSlug {
  return value === "acacia" || value === "arena" || value === "metroplex" ? value : "all";
}

export function generateStaticParams() {
  return centuryMovies.map((movie) => ({ slug: movie.slug }));
}

export default async function MovieDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | undefined>>;
}) {
  const { slug } = await params;
  const query = (await searchParams) ?? {};
  const movie = await getResolvedMovie(slug);
  if (!movie) notFound();

  return (
    <>
      <SiteHeader overlay />
      <MovieDetailClient movie={movie} initialCinema={parseCinema(query.cinema)} />
      <Footer />
    </>
  );
}
