"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const storageKey = "century-cinemax-theme";

export function ThemeModeToggle() {
  const [cinemaMode, setCinemaMode] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    const enabled = saved === "cinema";
    document.body.classList.toggle("cinema-mode", enabled);
    setCinemaMode(enabled);
  }, []);

  function toggleMode() {
    const next = !cinemaMode;
    document.body.classList.toggle("cinema-mode", next);
    window.localStorage.setItem(storageKey, next ? "cinema" : "light");
    setCinemaMode(next);
  }

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-pressed={cinemaMode}
      aria-label={cinemaMode ? "Switch to Light Mode" : "Switch to Cinema Mode"}
      className="inline-grid size-10 place-items-center rounded-full bg-white/[0.08] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)] transition-[background-color,scale] duration-150 hover:bg-white/[0.13] active:scale-[0.96]"
    >
      {cinemaMode ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  );
}
