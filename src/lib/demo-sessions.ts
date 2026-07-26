import type { CenturyMovie, Cinema, CinemaSlug, MovieFormat, Showtime } from "@/types";

const visibleTimes = ["10:30 AM", "1:00 PM", "4:30 PM", "7:45 PM", "10:15 PM"];
const cinemaOrder: Array<Exclude<CinemaSlug, "all">> = ["acacia", "arena", "metroplex"];

const branchFormatPreference: Record<Exclude<CinemaSlug, "all">, MovieFormat[]> = {
  acacia: ["VIP", "Dolby Atmos", "3D", "2D"],
  arena: ["IMAX", "Dolby Vision", "3D", "Dolby Atmos", "VIP", "2D"],
  metroplex: ["2D", "3D", "Dolby Atmos", "IMAX"],
};

const branchScreens: Record<Exclude<CinemaSlug, "all">, string[]> = {
  acacia: ["VIP Screen", "Screen 2", "Screen 4"],
  arena: ["IMAX Hall", "Premiere Screen", "Screen 3"],
  metroplex: ["Screen 1", "Screen 3", "Family Screen"],
};

function dateKeyFromOffset(dayOffset: number) {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  return date.toISOString().slice(0, 10);
}

function pickFormat(movie: CenturyMovie, cinema: Cinema, movieIndex: number, cinemaIndex: number, dayOffset: number): MovieFormat {
  const supported = branchFormatPreference[cinema.slug].filter((format) => movie.formats.includes(format) && cinema.formats.includes(format));
  if (supported.length) return supported[(movieIndex + cinemaIndex + dayOffset) % supported.length];
  return movie.formats.find((format) => cinema.formats.includes(format)) ?? "2D";
}

function priceFor(format: MovieFormat, cinemaSlug: Exclude<CinemaSlug, "all">) {
  if (format === "VIP" || format === "Premiere") return 35000;
  if (format === "IMAX" || format === "Dolby Vision" || format === "Dolby Atmos") return cinemaSlug === "metroplex" ? 30000 : 32000;
  if (format === "3D") return 28000;
  return cinemaSlug === "metroplex" ? 23000 : 25000;
}

function statusFor(movie: CenturyMovie, dayOffset: number, seed: number): Showtime["status"] {
  if (movie.status === "coming-soon") return "preview";
  if (dayOffset === 0 && seed % 7 === 0) return "selling-fast";
  if (dayOffset === 6 && seed % 11 === 0) return "sold-out";
  return "available";
}

export function generateDemoSessions(movies: CenturyMovie[], cinemas: Cinema[]) {
  return movies.flatMap((movie, movieIndex) =>
    cinemas.flatMap((cinema, cinemaIndex) =>
      Array.from({ length: 7 }, (_, dayOffset) => {
        const format = pickFormat(movie, cinema, movieIndex, cinemaIndex, dayOffset);
        const seed = movieIndex + cinemaIndex + dayOffset;
        const status = statusFor(movie, dayOffset, seed);
        const time = visibleTimes[(movieIndex + cinemaIndex + dayOffset) % visibleTimes.length];
        const id = `${movie.slug}-${cinema.slug}-${dayOffset}-${time.replace(/[^0-9apm]/gi, "").toLowerCase()}`;
        const price = priceFor(format, cinema.slug);

        return {
          id,
          movieSlug: movie.slug,
          cinemaSlug: cinema.slug,
          dayOffset,
          dateKey: dateKeyFromOffset(dayOffset),
          time,
          screen: branchScreens[cinema.slug][seed % branchScreens[cinema.slug].length],
          format,
          formats: [format],
          price,
          adultPrice: price,
          seatsAvailable: status === "sold-out" ? 0 : status === "selling-fast" ? 18 : 74 - ((seed * 5) % 22),
          status,
          availability: status === "preview" ? "available" : status,
        } satisfies Showtime;
      }),
    ),
  );
}

export function firstAvailableSession(showtimes: Showtime[], movieSlug?: string, cinemaSlug?: string, dateKey?: string) {
  return showtimes.find((session) => {
    const movieMatch = !movieSlug || session.movieSlug === movieSlug;
    const cinemaMatch = !cinemaSlug || cinemaSlug === "all" || session.cinemaSlug === cinemaSlug;
    const dateMatch = !dateKey || session.dateKey === dateKey;
    return movieMatch && cinemaMatch && dateMatch && session.status !== "sold-out";
  }) ?? showtimes.find((session) => session.status !== "sold-out") ?? showtimes[0] ?? null;
}
