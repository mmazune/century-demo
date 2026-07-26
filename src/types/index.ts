export type CinemaSlug = "all" | "acacia" | "arena" | "metroplex";

export type MovieStatus = "now-showing" | "coming-soon" | "special-event";

export type MovieFormat =
  | "2D"
  | "3D"
  | "IMAX"
  | "Dolby Atmos"
  | "Dolby Vision"
  | "VIP"
  | "Premiere"
  | "Kids"
  | "Subtitled"
  | "Dubbed";

export type MovieTheme = {
  accent: string;
  wash: string;
  cta: string;
  mood: string;
};

export type CenturyMovie = {
  slug: string;
  tmdbId: number | null;
  title: string;
  searchYear?: number;
  status: MovieStatus;
  rating: string;
  formats: MovieFormat[];
  cinemas: Exclude<CinemaSlug, "all">[];
  featured: boolean;
  themeTint: string;
  theme: MovieTheme;
  trailerUrl: string;
  localFallbackPoster: string;
  localFallbackBackdrop: string;
  heroFocalPoint: string;
  fallbackOverview: string;
  fallbackRuntime: number;
  fallbackGenres: string[];
  fallbackReleaseDate: string;
};

export type MovieTrailer = {
  provider: "youtube";
  key: string;
  name: string;
  type: string;
  official: boolean;
  source: "local" | "tmdb";
  embedUrl: string;
};

export type ResolvedMovie = CenturyMovie & {
  overview: string;
  runtime: number | null;
  genres: string[];
  releaseDate: string;
  posterUrl: string;
  backdropUrl: string;
  logoUrl: string | null;
  trailerEmbedUrl: string | null;
  trailerName: string | null;
  trailer: MovieTrailer | null;
  fallbackReason: string | null;
  imageStatus: {
    poster: "tmdb" | "fallback";
    backdrop: "tmdb" | "fallback";
    logo: "tmdb" | "fallback";
  };
};

export type Cinema = {
  slug: Exclude<CinemaSlug, "all">;
  displayName: string;
  shortLabel: string;
  address: string;
  managerPhone: string;
  features: string[];
  formats: MovieFormat[];
  image: string | null;
};

export type Showtime = {
  id: string;
  movieSlug: string;
  cinemaSlug: Exclude<CinemaSlug, "all">;
  dayOffset: number;
  dateKey: string;
  time: string;
  screen: string;
  format: MovieFormat;
  formats: MovieFormat[];
  price: number;
  adultPrice: number;
  seatsAvailable: number;
  status: "available" | "selling-fast" | "sold-out" | "preview";
  availability: "available" | "selling-fast" | "sold-out";
};
