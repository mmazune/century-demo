import { NextResponse } from "next/server";
import { centuryMovies } from "@/data/century-movies";
import { getResolvedMovies } from "@/lib/resolve-movies";
import { getTmdbEnvStatus } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "TMDb debug route is disabled in production." }, { status: 404 });
  }

  const env = getTmdbEnvStatus();
  const resolvedMovies = await getResolvedMovies();

  return NextResponse.json({
    envPresent: {
      accessToken: env.accessToken,
      apiKey: env.apiKey,
    },
    authMethod: env.authMethod,
    movies: resolvedMovies.map((movie) => {
      const rawMovie = centuryMovies.find((item) => item.slug === movie.slug);
      return {
        slug: movie.slug,
        title: movie.title,
        tmdbId: movie.tmdbId,
        hasPoster: movie.imageStatus.poster === "tmdb",
        hasBackdrop: movie.imageStatus.backdrop === "tmdb",
        hasLogo: movie.imageStatus.logo === "tmdb",
        posterUrlPreview: movie.posterUrl.startsWith("https://image.tmdb.org/"),
        backdropUrlPreview: movie.backdropUrl.startsWith("https://image.tmdb.org/"),
        trailerFound: Boolean(movie.trailerEmbedUrl),
        fallbackReason: movie.fallbackReason ?? (rawMovie?.tmdbId ? null : "No TMDb ID configured"),
      };
    }),
  });
}
