"use client";

import { useCinemaPreference } from "@/components/cinema/useCinemaPreference";
import { TrailerModal } from "@/components/movie/TrailerModal";
import { UniversalMovieHero } from "@/components/movie/UniversalMovieHero";
import { useState } from "react";
import type { CinemaSlug, ResolvedMovie } from "@/types";

export function MovieDetailClient({ movie, initialCinema }: { movie: ResolvedMovie; initialCinema: CinemaSlug }) {
  const { setSelectedCinema } = useCinemaPreference();
  const [localCinema, setLocalCinema] = useState<CinemaSlug>(initialCinema);
  const [dayOffset, setDayOffset] = useState(0);
  const [trailerOpen, setTrailerOpen] = useState(false);

  function updateCinema(cinema: CinemaSlug) {
    setLocalCinema(cinema);
    setSelectedCinema(cinema);
  }

  return (
    <>
      <UniversalMovieHero
        movie={movie}
        mode="detail"
        selectedDate={dayOffset}
        selectedCinema={localCinema}
        onDateChange={setDayOffset}
        onCinemaChange={updateCinema}
        onTrailerOpen={() => setTrailerOpen(true)}
        showBookingPanel
      />
      <TrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} trailer={movie.trailer} trailerUrl={movie.trailerUrl} title={movie.title} />
    </>
  );
}
