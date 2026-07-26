"use client";

import { useCinemaPreference } from "@/components/cinema/useCinemaPreference";
import { MovieRail } from "@/components/movie/MovieRail";
import { TrailerModal } from "@/components/movie/TrailerModal";
import { UniversalMovieHero } from "@/components/movie/UniversalMovieHero";
import { AppPromoSection } from "@/components/sections/AppPromoSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FaqContactTeaser } from "@/components/sections/FaqContactTeaser";
import { LocationsPreview } from "@/components/sections/LocationsPreview";
import type { ResolvedMovie } from "@/types";
import { useMemo, useState } from "react";

export function HomeExperience({ featuredMovie, movies }: { featuredMovie: ResolvedMovie; movies: ResolvedMovie[] }) {
  const { selectedCinema, setSelectedCinema } = useCinemaPreference();
  const [trailerMovie, setTrailerMovie] = useState<ResolvedMovie | null>(null);
  const [selectedDate, setSelectedDate] = useState(0);

  const featured = featuredMovie;
  const filtered = useMemo(
    () => movies.filter((movie) => selectedCinema === "all" || movie.cinemas.includes(selectedCinema)),
    [movies, selectedCinema],
  );
  const nowShowing = filtered.filter((movie) => movie.status === "now-showing" || movie.status === "special-event");
  const comingSoon = filtered.filter((movie) => movie.status === "coming-soon");

  return (
    <>
      <UniversalMovieHero
        movie={featured}
        mode="home"
        selectedDate={selectedDate}
        selectedCinema={selectedCinema}
        onDateChange={setSelectedDate}
        onCinemaChange={setSelectedCinema}
        onTrailerOpen={() => setTrailerMovie(featured)}
        showBookingPanel
      />

      <main className="mx-auto grid max-w-[1440px] gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <MovieRail title="Now showing" movies={nowShowing} selectedCinema={selectedCinema} />
        <MovieRail title="Coming soon" movies={comingSoon} selectedCinema={selectedCinema} />
      </main>
      <ExperienceSection />
      <AppPromoSection />
      <LocationsPreview />
      <FaqContactTeaser />
      <TrailerModal open={Boolean(trailerMovie)} onClose={() => setTrailerMovie(null)} trailer={trailerMovie?.trailer} trailerUrl={trailerMovie?.trailerUrl ?? ""} title={trailerMovie?.title ?? "Trailer"} />
    </>
  );
}
