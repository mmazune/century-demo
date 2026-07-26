import { cinemas } from "@/data/cinemas";
import { centuryMovies } from "@/data/century-movies";
import { generateDemoSessions } from "@/lib/demo-sessions";

export const showtimes = generateDemoSessions(centuryMovies, cinemas);

export function getShowtimes(movieSlug: string, cinemaSlug: string, dayOffset: number) {
  return showtimes.filter(
    (showtime) =>
      showtime.movieSlug === movieSlug &&
      showtime.dayOffset === dayOffset &&
      (cinemaSlug === "all" || showtime.cinemaSlug === cinemaSlug),
  );
}
