export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export type TmdbImageSize = "w300" | "w500" | "w780" | "w1280" | "original";

function buildTmdbImageUrl(path: string | null | undefined, size: TmdbImageSize) {
  if (!path) return null;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath.includes("undefined") || normalizedPath.includes("null")) return null;
  return `${TMDB_IMAGE_BASE}/${size}${normalizedPath}`;
}

export function tmdbPosterUrl(path: string | null | undefined, size: Extract<TmdbImageSize, "w500" | "w780"> = "w500") {
  return buildTmdbImageUrl(path, size);
}

export function tmdbBackdropUrl(path: string | null | undefined, size: Extract<TmdbImageSize, "w1280" | "original"> = "w1280") {
  return buildTmdbImageUrl(path, size);
}

export function tmdbLogoUrl(path: string | null | undefined, size: Extract<TmdbImageSize, "original"> = "original") {
  return buildTmdbImageUrl(path, size);
}

export function tmdbImage(path: string | null | undefined, size: TmdbImageSize) {
  return buildTmdbImageUrl(path, size);
}
