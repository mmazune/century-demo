import fs from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const envPath = path.join(projectRoot, ".env.local");
const moviesPath = path.join(projectRoot, "src", "data", "century-movies.ts");
const API_BASE = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

function loadDotEnvLocal() {
  if (!fs.existsSync(envPath)) return false;

  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match) continue;
    const [, key, rawValue] = match;
    if (process.env[key]) continue;
    process.env[key] = rawValue.trim().replace(/^['"]|['"]$/g, "");
  }

  return true;
}

function parseMovies() {
  const source = fs.readFileSync(moviesPath, "utf8");
  const blocks = [...source.matchAll(/\{\s*slug:\s*"([^"]+)"[\s\S]*?\n\s*\}/g)];
  return blocks.map((match) => {
    const block = match[0];
    const title = block.match(/title:\s*"([^"]+)"/)?.[1] ?? match[1];
    const tmdbIdValue = block.match(/tmdbId:\s*(\d+|null)/)?.[1] ?? "null";
    const searchYearValue = block.match(/searchYear:\s*(\d+)/)?.[1];
    const trailerUrl = block.match(/trailerUrl:\s*"([^"]*)"/)?.[1] ?? "";
    return {
      slug: match[1],
      title,
      tmdbId: tmdbIdValue === "null" ? null : Number(tmdbIdValue),
      searchYear: searchYearValue ? Number(searchYearValue) : undefined,
      trailerUrl,
    };
  });
}

function imageUrl(filePath, size) {
  if (!filePath) return null;
  const normalizedPath = filePath.startsWith("/") ? filePath : `/${filePath}`;
  const url = `${IMAGE_BASE}/${size}${normalizedPath}`;
  if (url.includes("undefined") || url.includes("null")) {
    throw new Error(`Image URL builder created invalid URL: ${url}`);
  }
  return url;
}

function youtubeKeyFromUrl(url) {
  if (!url) return null;
  return url.match(/[?&]v=([A-Za-z0-9_-]+)/)?.[1] ?? url.match(/youtu\.be\/([A-Za-z0-9_-]+)/)?.[1] ?? url.match(/youtube\.com\/embed\/([A-Za-z0-9_-]+)/)?.[1] ?? null;
}

function bestTrailer(videos = [], trailerUrl = "") {
  const localKey = youtubeKeyFromUrl(trailerUrl);
  if (localKey) return { found: true, source: "local" };

  const youtube = videos.filter((video) => video.site?.toLowerCase() === "youtube" && video.key);
  const trailers = youtube.filter((video) => video.type?.toLowerCase() === "trailer");
  const teasers = youtube.filter((video) => video.type?.toLowerCase() === "teaser");
  const picked = trailers.find((video) => video.official) ?? trailers[0] ?? teasers.find((video) => video.official) ?? teasers[0] ?? youtube[0];
  return { found: Boolean(picked), source: picked ? "tmdb" : "none" };
}

function scoreSearchResult(movie, result) {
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

async function tmdbFetch(endpoint, params = {}) {
  const accessToken = process.env.TMDB_ACCESS_TOKEN?.trim() || process.env.TMDB_READ_ACCESS_TOKEN?.trim();
  const apiKey = process.env.TMDB_API_KEY?.trim();
  const url = new URL(`${API_BASE}${endpoint}`);

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }

  const headers = { accept: "application/json" };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  } else if (apiKey) {
    url.searchParams.set("api_key", apiKey);
  }

  const response = await fetch(url, { headers });
  if (response.status === 401 || response.status === 403) {
    throw new Error(`TMDb authentication failed: ${response.status} ${response.statusText}`);
  }
  if (!response.ok) {
    throw new Error(`TMDb request failed: ${response.status} ${response.statusText} for ${endpoint}`);
  }
  return response.json();
}

async function fetchMovieDetail(tmdbId) {
  return tmdbFetch(`/movie/${tmdbId}`, {
    append_to_response: "images,videos",
    include_image_language: "en,null",
    language: "en-US",
  });
}

async function searchBestMovie(movie) {
  const search = await tmdbFetch("/search/movie", {
    query: movie.title,
    year: movie.searchYear,
    include_adult: false,
    language: "en-US",
  });

  return (search.results ?? [])
    .filter((result) => result.id && (result.poster_path || result.backdrop_path))
    .sort((a, b) => scoreSearchResult(movie, b) - scoreSearchResult(movie, a))[0] ?? null;
}

async function main() {
  const envFileLoaded = loadDotEnvLocal();
  const accessToken = Boolean(process.env.TMDB_ACCESS_TOKEN?.trim() || process.env.TMDB_READ_ACCESS_TOKEN?.trim());
  const apiKey = Boolean(process.env.TMDB_API_KEY?.trim());
  const authMethod = accessToken ? "bearer" : apiKey ? "api_key" : "missing";
  const movies = parseMovies();

  console.log(`TMDb env present: accessToken=${accessToken} apiKey=${apiKey} envFile=${envFileLoaded}`);
  console.log(`accessToken env present: ${accessToken}`);
  console.log(`apiKey env present: ${apiKey}`);
  console.log(`envFile present: ${envFileLoaded}`);
  console.log(`TMDb auth method: ${authMethod}`);

  if (!accessToken && !apiKey) {
    console.log("TMDb env missing. Add TMDB_ACCESS_TOKEN or TMDB_API_KEY to .env.local to verify live artwork.");
    for (const movie of movies) {
      console.log(`${movie.title} | tmdbId=${movie.tmdbId ?? "missing"} | skipped: TMDb env missing`);
    }
    return;
  }

  let posters = 0;
  let backdrops = 0;

  for (const movie of movies) {
    let detail = null;
    let resolvedTmdbId = movie.tmdbId;
    let searchFallback = "no";
    if (movie.tmdbId) {
      detail = await fetchMovieDetail(movie.tmdbId);
    }

    if (!detail?.poster_path || !detail?.backdrop_path) {
      const fallback = await searchBestMovie(movie);
      if (fallback?.id && fallback.id !== movie.tmdbId) {
        const fallbackDetail = await fetchMovieDetail(fallback.id);
        if (fallbackDetail?.poster_path || fallbackDetail?.backdrop_path) {
          detail = fallbackDetail;
          resolvedTmdbId = fallback.id;
          searchFallback = "yes";
        }
      }
    }

    const posterUrl = imageUrl(detail?.poster_path, "w500");
    const backdropUrl = imageUrl(detail?.backdrop_path, "w1280");
    const logoCount = detail?.images?.logos?.length ?? 0;
    const trailer = bestTrailer(detail?.videos?.results, movie.trailerUrl);

    if (posterUrl) posters += 1;
    if (backdropUrl) backdrops += 1;

    console.log(
      [
        `${movie.title}`,
        `tmdbId=${resolvedTmdbId ?? "missing"}`,
        `configured_tmdbId=${movie.tmdbId ?? "missing"}`,
        `search_fallback=${searchFallback}`,
        `poster_path=${detail?.poster_path ? "yes" : "no"}`,
        `backdrop_path=${detail?.backdrop_path ? "yes" : "no"}`,
        `logo_count=${logoCount}`,
        `trailer_found=${trailer.found ? "yes" : "no"}${trailer.source !== "none" ? `:${trailer.source}` : ""}`,
        `final_poster_url=${posterUrl ? "yes" : "no"}`,
        `final_backdrop_url=${backdropUrl ? "yes" : "no"}`,
      ].join(" | "),
    );
  }

  if (posters === 0) {
    throw new Error("TMDb env exists, but all movies resolved without posters.");
  }

  console.log(`TMDb verification complete: posters=${posters}/${movies.length} backdrops=${backdrops}/${movies.length}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
