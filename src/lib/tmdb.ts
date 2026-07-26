import "server-only";

import type { MovieTrailer } from "@/types";

export type TmdbGenre = {
  id: number;
  name: string;
};

export type TmdbLogo = {
  file_path?: string | null;
  iso_639_1?: string | null;
};

export type TmdbVideo = {
  id: string;
  key?: string;
  name?: string;
  site?: string;
  type?: string;
  official?: boolean;
  published_at?: string;
};

export type TmdbMovieDetail = {
  id: number;
  title?: string;
  original_title?: string;
  overview?: string;
  runtime?: number | null;
  release_date?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  genres?: TmdbGenre[];
  images?: {
    logos?: TmdbLogo[];
  };
  videos?: {
    results?: TmdbVideo[];
  };
};

export type TmdbSearchResult = {
  id: number;
  title?: string;
  original_title?: string;
  release_date?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  popularity?: number;
};

export type TmdbSearchResponse = {
  results?: TmdbSearchResult[];
};

export type TmdbEnvStatus = {
  accessToken: boolean;
  apiKey: boolean;
  envMissing: boolean;
  authMethod: "bearer" | "api_key" | "missing";
};

const API_BASE = "https://api.themoviedb.org/3";
const DETAIL_APPEND = "images,videos,credits";
let loggedEnvStatus = false;

function isDev() {
  return process.env.NODE_ENV === "development";
}

function devWarn(message: string, meta?: Record<string, unknown>) {
  if (!isDev()) return;
  console.warn(`[tmdb] ${message}`, meta ?? "");
}

function getTmdbCredentials() {
  const accessToken = process.env.TMDB_ACCESS_TOKEN?.trim() || process.env.TMDB_READ_ACCESS_TOKEN?.trim() || "";
  const apiKey = process.env.TMDB_API_KEY?.trim() || "";

  if (!loggedEnvStatus && isDev()) {
    loggedEnvStatus = true;
    console.info(`[tmdb] TMDb env present: accessToken=${Boolean(accessToken)} apiKey=${Boolean(apiKey)}`);
  }

  return { accessToken, apiKey };
}

export function getTmdbEnvStatus(): TmdbEnvStatus {
  const { accessToken, apiKey } = getTmdbCredentials();
  return {
    accessToken: Boolean(accessToken),
    apiKey: Boolean(apiKey),
    envMissing: !accessToken && !apiKey,
    authMethod: accessToken ? "bearer" : apiKey ? "api_key" : "missing",
  };
}

function buildTmdbUrl(endpoint: string, params?: URLSearchParams | Record<string, string | number | boolean | undefined>) {
  const url = new URL(endpoint.startsWith("http") ? endpoint : `${API_BASE}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`);
  const searchParams = params instanceof URLSearchParams ? params : new URLSearchParams();

  if (!(params instanceof URLSearchParams)) {
    Object.entries(params ?? {}).forEach(([key, value]) => {
      if (value !== undefined && value !== "") searchParams.set(key, String(value));
    });
  }

  searchParams.forEach((value, key) => {
    if (value !== "") url.searchParams.set(key, value);
  });

  return url;
}

export async function tmdbFetch<T>(
  endpoint: string,
  params?: URLSearchParams | Record<string, string | number | boolean | undefined>,
  context?: string,
): Promise<T | null> {
  const { accessToken, apiKey } = getTmdbCredentials();
  if (!accessToken && !apiKey) {
    devWarn("TMDb env missing.", { endpoint, context });
    return null;
  }

  const url = buildTmdbUrl(endpoint, params);
  const headers: HeadersInit = { accept: "application/json" };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  } else {
    url.searchParams.set("api_key", apiKey);
  }

  let response: Response;
  try {
    response = await fetch(url, {
      headers,
      next: { revalidate: 60 * 60 * 12 },
    });
  } catch (error) {
    devWarn("TMDb fetch failed before response.", { endpoint, context, error: error instanceof Error ? error.message : "Unknown error" });
    return null;
  }

  if (!response.ok) {
    devWarn("TMDb fetch failed.", {
      endpoint,
      context,
      status: response.status,
      statusText: response.statusText,
    });
    return null;
  }

  return (await response.json()) as T;
}

export function youtubeKeyFromUrl(url: string) {
  const trimmed = url.trim();
  if (!trimmed) return null;

  const watchMatch = trimmed.match(/[?&]v=([A-Za-z0-9_-]+)/);
  const shortMatch = trimmed.match(/youtu\.be\/([A-Za-z0-9_-]+)/);
  const embedMatch = trimmed.match(/youtube\.com\/embed\/([A-Za-z0-9_-]+)/);
  return watchMatch?.[1] ?? shortMatch?.[1] ?? embedMatch?.[1] ?? null;
}

export function youtubeEmbedUrl(key: string) {
  return `https://www.youtube.com/embed/${key}?autoplay=0&rel=0&playsinline=1`;
}

export function trailerFromLocal(url: string): MovieTrailer | null {
  const key = youtubeKeyFromUrl(url);
  if (!key) return null;
  return {
    provider: "youtube",
    key,
    name: "Official trailer",
    type: "Trailer",
    official: true,
    source: "local",
    embedUrl: youtubeEmbedUrl(key),
  };
}

export function getBestTrailer(videos: TmdbVideo[] = []): MovieTrailer | null {
  const youtube = videos.filter((video) => video.site?.toLowerCase() === "youtube" && video.key);
  const trailers = youtube.filter((video) => video.type?.toLowerCase() === "trailer");
  const teasers = youtube.filter((video) => video.type?.toLowerCase() === "teaser");
  const picked = trailers.find((video) => video.official) ?? trailers[0] ?? teasers.find((video) => video.official) ?? teasers[0] ?? youtube[0];

  if (!picked?.key) return null;

  return {
    provider: "youtube",
    key: picked.key,
    name: picked.name ?? "Trailer",
    type: picked.type ?? "Video",
    official: Boolean(picked.official),
    source: "tmdb",
    embedUrl: youtubeEmbedUrl(picked.key),
  };
}

export async function fetchTmdbMovieDetails(tmdbId: number, context?: string) {
  return tmdbFetch<TmdbMovieDetail>(
    `/movie/${tmdbId}`,
    {
      append_to_response: DETAIL_APPEND,
      include_image_language: "en,null",
      language: "en-US",
    },
    context ?? `movie ${tmdbId}`,
  );
}

export async function searchTmdbMovies(title: string, year?: number, context?: string) {
  return tmdbFetch<TmdbSearchResponse>(
    "/search/movie",
    {
      query: title,
      year,
      include_adult: false,
      language: "en-US",
    },
    context ?? `search ${title}`,
  );
}
