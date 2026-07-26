import { BookingDemoClient } from "@/components/booking/BookingDemoClient";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getCinemaBySlug } from "@/data/cinemas";
import { getMovieBySlug } from "@/data/century-movies";
import { showtimes } from "@/data/showtimes";
import { firstAvailableSession } from "@/lib/demo-sessions";

export default async function BookingDemoPage({ searchParams }: { searchParams?: Promise<Record<string, string | undefined>> }) {
  const params = (await searchParams) ?? {};
  const requestedShowtime = params.showtime ? showtimes.find((item) => item.id === params.showtime) : null;
  const fallbackShowtime = firstAvailableSession(showtimes, params.movie, params.cinema, params.date);
  const showtime = requestedShowtime ?? fallbackShowtime;
  const movie = getMovieBySlug(params.movie ?? showtime?.movieSlug ?? "");
  const cinema = getCinemaBySlug(params.cinema ?? showtime?.cinemaSlug ?? "");

  return (
    <>
      <SiteHeader />
      <BookingDemoClient
        movie={movie ? { slug: movie.slug, title: movie.title } : null}
        cinema={cinema ? { slug: cinema.slug, displayName: cinema.displayName } : null}
        dateLabel={params.date ?? showtime?.dateKey ?? "Today"}
        showtimeLabel={params.time ?? showtime?.time ?? "10:30 AM"}
        formatLabel={params.format ?? showtime?.format ?? "2D"}
      />
      <Footer />
    </>
  );
}
