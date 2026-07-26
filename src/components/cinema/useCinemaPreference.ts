"use client";

import { useCallback, useEffect, useState } from "react";
import type { CinemaSlug } from "@/types";

const STORAGE_KEY = "century-cinema";
const EVENT_NAME = "century-cinema-change";
const validCinemas: CinemaSlug[] = ["all", "acacia", "arena", "metroplex"];

function sanitize(value: string | null): CinemaSlug {
  return validCinemas.includes(value as CinemaSlug) ? (value as CinemaSlug) : "all";
}

export function useCinemaPreference() {
  const [selectedCinema, setSelectedCinemaState] = useState<CinemaSlug>("all");

  useEffect(() => {
    setSelectedCinemaState(sanitize(window.localStorage.getItem(STORAGE_KEY)));

    const sync = () => setSelectedCinemaState(sanitize(window.localStorage.getItem(STORAGE_KEY)));
    window.addEventListener("storage", sync);
    window.addEventListener(EVENT_NAME, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(EVENT_NAME, sync);
    };
  }, []);

  const setSelectedCinema = useCallback((cinema: CinemaSlug) => {
    window.localStorage.setItem(STORAGE_KEY, cinema);
    setSelectedCinemaState(cinema);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  return { selectedCinema, setSelectedCinema };
}
