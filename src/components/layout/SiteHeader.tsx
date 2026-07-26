"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Search, UserRound, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CinemaSelector } from "@/components/cinema/CinemaSelector";
import { useCinemaPreference } from "@/components/cinema/useCinemaPreference";
import { ThemeModeToggle } from "@/components/layout/ThemeModeToggle";
import { centuryMovies } from "@/data/century-movies";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Movies", href: "/movies" },
  { label: "Cinemas", href: "/cinemas" },
  { label: "Booking", href: "/booking-demo" },
  { label: "The App", href: "/app" },
  { label: "Gift Card", href: "/gift-card" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const { selectedCinema, setSelectedCinema } = useCinemaPreference();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<"search" | "account" | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const panelRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matches = query
      ? centuryMovies.filter((movie) => movie.title.toLowerCase().includes(query))
      : centuryMovies.slice(0, 5);

    return matches.slice(0, 5);
  }, [searchQuery]);

  useEffect(() => {
    setMobileOpen(false);
    setActivePanel(null);
  }, [pathname]);

  useEffect(() => {
    if (!activePanel) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActivePanel(null);
    }

    function handlePointerDown(event: PointerEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setActivePanel(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [activePanel]);

  useEffect(() => {
    if (activePanel === "search") {
      window.setTimeout(() => searchInputRef.current?.focus(), 0);
    }
  }, [activePanel]);

  return (
    <header
      className={cn(
        "z-50 max-w-[100vw] overflow-visible border-b border-white/10 bg-century-black/92 backdrop-blur-md",
        overlay ? "fixed inset-x-0 top-0" : "sticky top-0 w-full",
      )}
    >
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1480px] items-center gap-5 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-[150px] items-center" aria-label="Century Cinemax home">
          <Image
            src="/assets/brand/century-cinemax-logo-light.png"
            alt="Century Cinemax"
            width={188}
            height={48}
            priority
            className="h-auto w-[150px] sm:w-[176px]"
          />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-5 xl:flex" aria-label="Primary navigation">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative min-h-10 px-1 py-3 text-sm font-semibold text-century-muted transition-[color] duration-150 hover:text-white focus-visible:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            aria-label="Search movies"
            aria-expanded={activePanel === "search"}
            aria-controls="header-action-panel"
            onClick={(event) => {
              event.stopPropagation();
              setActivePanel((panel) => (panel === "search" ? null : "search"));
            }}
            className="hidden size-10 place-items-center rounded-full bg-white/[0.07] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition-[background-color,scale] duration-150 active:scale-[0.96] md:grid"
          >
            <Search className="size-4" aria-hidden="true" />
          </button>
          <div className="hidden 2xl:block">
            <CinemaSelector selectedCinema={selectedCinema} onChange={setSelectedCinema} compact showLabel={false} />
          </div>
          <ThemeModeToggle />
          <button
            type="button"
            aria-label="Account"
            aria-expanded={activePanel === "account"}
            aria-controls="header-action-panel"
            onClick={(event) => {
              event.stopPropagation();
              setActivePanel((panel) => (panel === "account" ? null : "account"));
            }}
            className="hidden size-10 place-items-center rounded-full bg-white/[0.07] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition-[background-color,scale] duration-150 active:scale-[0.96] md:grid"
          >
            <UserRound className="size-4" aria-hidden="true" />
          </button>
          <Link
            href="/booking-demo"
            className="hidden min-h-10 rounded-full bg-century-yellow px-4 py-2.5 text-sm font-extrabold text-black shadow-yellow transition-[background-color,scale] duration-150 active:scale-[0.96] sm:inline-flex"
          >
            Quick Book
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close mobile navigation" : "Open mobile navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-full bg-white/[0.08] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)] transition-[background-color,scale] duration-150 active:scale-[0.96] xl:hidden"
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {activePanel ? (
        <div ref={panelRef} id="header-action-panel" className="absolute right-4 top-[76px] z-[60] w-[min(420px,calc(100vw-2rem))] rounded-2xl bg-[#12100f]/98 p-4 text-white shadow-[0_24px_70px_rgba(0,0,0,0.46),0_0_0_1px_rgba(255,255,255,0.12)] backdrop-blur-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-century-yellow">
                {activePanel === "search" ? "Demo Search" : "Century Account"}
              </p>
              <h2 className="mt-1 font-heading text-xl font-extrabold">
                {activePanel === "search" ? "Find a movie" : "Account demo coming soon."}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close header panel"
              onClick={() => setActivePanel(null)}
              className="grid size-10 flex-none place-items-center rounded-full bg-white/[0.08] text-white transition-[background-color,scale] duration-150 hover:bg-white/[0.14] active:scale-[0.96]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          {activePanel === "search" ? (
            <div className="mt-4">
              <label className="block">
                <span className="sr-only">Search Century movies</span>
                <input
                  ref={searchInputRef}
                  name="header-movie-search"
                  type="search"
                  autoComplete="off"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Try Scary Movie…"
                  className="min-h-12 w-full rounded-xl border border-white/10 bg-white/[0.08] px-4 text-sm font-semibold text-white placeholder:text-white/45"
                />
              </label>
              <div className="mt-3 grid gap-2">
                {searchResults.map((movie) => (
                  <Link
                    key={movie.slug}
                    href={`/movies/${movie.slug}`}
                    className="rounded-xl bg-white/[0.06] px-4 py-3 text-sm font-bold text-[#f0e8df] transition-[background-color,color] duration-150 hover:bg-white/[0.11] hover:text-white"
                  >
                    {movie.title}
                  </Link>
                ))}
              </div>
              <Link href="/movies" className="mt-4 inline-flex min-h-10 items-center rounded-full bg-century-yellow px-4 text-sm font-extrabold text-black shadow-yellow">
                View all movies
              </Link>
            </div>
          ) : (
            <div className="mt-4 rounded-xl bg-white/[0.06] p-4 text-sm leading-6 text-[#e8ded4]">
              Sign-in, saved tickets, and loyalty points are planned for the production account system. For this demo, continue as a guest through the booking flow.
              <Link href="/booking-demo" className="mt-4 inline-flex min-h-10 items-center rounded-full bg-century-yellow px-4 text-sm font-extrabold text-black shadow-yellow">
                Try guest booking
              </Link>
            </div>
          )}
        </div>
      ) : null}
      <div
        id="mobile-navigation"
        className={cn(
          "xl:hidden",
          mobileOpen ? "block" : "hidden",
        )}
      >
        <div className="mx-auto w-full max-w-[1480px] px-4 pb-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-[#12100f]/96 p-4 text-white shadow-[0_24px_70px_rgba(0,0,0,0.42)] backdrop-blur-md">
            <nav aria-label="Mobile navigation" className="grid gap-2 sm:grid-cols-2">
              {nav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-extrabold text-[#eee8e0] transition-[background-color,color] duration-150 hover:bg-white/[0.08] hover:text-white focus-visible:bg-white/[0.08]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <CinemaSelector selectedCinema={selectedCinema} onChange={setSelectedCinema} compact showLabel={false} />
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#c8c2bc]">Cinema Mode</span>
                <ThemeModeToggle />
              </div>
            </div>
            <Link
              href="/booking-demo"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow transition-[scale] duration-150 active:scale-[0.98]"
            >
              Quick Book
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
