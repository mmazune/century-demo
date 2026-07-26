import "server-only";

import { centuryMovies, getMovieBySlug } from "@/data/century-movies";
import { tmdbBackdropUrl, tmdbLogoUrl, tmdbPosterUrl } from "@/lib/tmdb-images";
import {
  fetchTmdbMovieDetails,
  getBestTrailer,
  getTmdbEnvStatus,
  searchTmdbMovies,
  trailerFromLocal,
  type TmdbLogo,
  type TmdbMovieDetail,
  type TmdbSearchResult,
} from "@/lib/tmdb";
import type { CenturyMovie, ResolvedMovie } from "@/types";

function devWarn(message: string, meta?: Record<string, unknown>) {
  if (process.env.NODE_ENV !== "development") return;
  console.warn(`[movies] ${message}`, meta ?? "");
}

export function getBestLogo(images: TmdbMovieDetail["images"] | null | undefined) {
  const logos = images?.logos ?? [];
  const logo =
    logos.find((item: TmdbLogo) => item.iso_639_1 === "en" && item.file_path) ??
    logos.find((item: TmdbLogo) => item.iso_639_1 === null && item.file_path) ??
    logos.find((item: TmdbLogo) => item.file_path);

  return tmdbLogoUrl(logo?.file_path);
}

export function resolveTmdbArtwork(movie: CenturyMovie, detail: TmdbMovieDetail | null) {
  const status = getTmdbEnvStatus();
  const posterUrl = tmdbPosterUrl(detail?.poster_path, "w500");
  const backdropUrl = tmdbBackdropUrl(detail?.backdrop_path, "w1280");
  const logoUrl = getBestLogo(detail?.images);
  const reasons: string[] = [];

  if (status.envMissing) reasons.push("TMDb env missing");
  if (movie.tmdbId && !detail && !status.envMissing) reasons.push("TMDb details request failed");
  if (!movie.tmdbId) reasons.push("No TMDb ID configured");
  if (detail && !posterUrl) reasons.push("TMDb poster_path missing");
  if (detail && !backdropUrl) reasons.push("TMDb backdrop_path missing");

  if (!posterUrl) {
    devWarn("using fallback poster", { slug: movie.slug, tmdbId: movie.tmdbId, reason: reasons.join("; ") || "unknown" });
  }

  if (!backdropUrl) {
    devWarn("using fallback backdrop", { slug: movie.slug, tmdbId: movie.tmdbId, reason: reasons.join("; ") || "unknown" });
  }

  return {
    posterUrl: posterUrl ?? movie.localFallbackPoster,
    backdropUrl: backdropUrl ?? movie.localFallbackBackdrop,
    logoUrl,
    imageStatus: {
      poster: posterUrl ? ("tmdb" as const) : ("fallback" as const),
      backdrop: backdropUrl ? ("tmdb" as const) : ("fallback" as const),
      logo: logoUrl ? ("tmdb" as const) : ("fallback" as const),
    },
    fallbackReason: reasons.length ? reasons.join("; ") : null,
  };
}

export function getCenturyMovie(slug: string) {
  return getMovieBySlug(slug) ?? null;
}

function scoreSearchResult(movie: CenturyMovie, result: TmdbSearchResult) {
  const title = (result.title ?? result.original_title ?? "").toLowerCase();
  const target = movie.title.toLowerCase();
  const releaseYear = result.release_date ? Number(result.release_date.slice(0, 4)) : null;
  let score = 0;

  if (title === target) score += 50;
  else if (title.includes(target) || target.includes(title)) score += 25;
  if (movie.searchYear && releaseYear === movie.searchYear) score += 20;
  if (result.poster_path) score += 12;
  if (result.backdrop_path) score += 12;
  score += Math.min(result.popularity ?? 0, 25) / 5;

  return score;
}

async function findSearchFallbackDetails(movie: CenturyMovie, detail: TmdbMovieDetail | null) {
  if (detail?.poster_path && detail.backdrop_path) return detail;

  const results = (await searchTmdbMovies(movie.title, movie.searchYear, `${movie.title} (${movie.slug}) fallback search`))?.results ?? [];
  const best = results
    .filter((result) => result.id && (result.poster_path || result.backdrop_path))
    .sort((a, b) => scoreSearchResult(movie, b) - scoreSearchResult(movie, a))[0];

  if (!best || best.id === detail?.id) return detail;

  const fallbackDetail = await fetchTmdbMovieDetails(best.id, `${movie.title} (${movie.slug}) fallback ${best.id}`);
  return fallbackDetail ?? detail;
}

export async function resolveMovie(movie: CenturyMovie): Promise<ResolvedMovie> {
  const initialDetail = movie.tmdbId ? await fetchTmdbMovieDetails(movie.tmdbId, `${movie.title} (${movie.slug})`) : null;
  const detail = await findSearchFallbackDetails(movie, initialDetail);
  const artwork = resolveTmdbArtwork(movie, detail);
  const trailer = trailerFromLocal(movie.trailerUrl) ?? getBestTrailer(detail?.videos?.results);

  if (!trailer) {
    devWarn("using trailer coming soon state", { slug: movie.slug, tmdbId: movie.tmdbId });
  }

  return {
    ...movie,
    tmdbId: detail?.id ?? movie.tmdbId,
    overview: detail?.overview || movie.fallbackOverview,
    runtime: detail?.runtime ?? movie.fallbackRuntime,
    genres: detail?.genres?.map((genre) => genre.name).filter(Boolean).slice(0, 3) ?? movie.fallbackGenres,
    releaseDate: detail?.release_date || movie.fallbackReleaseDate,
    posterUrl: artwork.posterUrl,
    backdropUrl: artwork.backdropUrl,
    logoUrl: artwork.logoUrl,
    trailer,
    trailerEmbedUrl: trailer?.embedUrl ?? null,
    trailerName: trailer?.name ?? null,
    fallbackReason: artwork.fallbackReason,
    imageStatus: artwork.imageStatus,
  };
}

export async function getResolvedMovies() {
  return Promise.all(centuryMovies.map(resolveMovie));
}

export async function getResolvedMovie(slug: string) {
  const movie = getCenturyMovie(slug);
  if (!movie) return null;
  return resolveMovie(movie);
}

export async function getFeaturedMovie() {
  const movie = centuryMovies.find((item) => item.featured) ?? centuryMovies[0];
  return resolveMovie(movie);
}
