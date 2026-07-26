import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, Ticket } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FormatBadge } from "@/components/movie/FormatBadge";
import { cinemas, getCinemaBySlug } from "@/data/cinemas";
import { showtimes } from "@/data/showtimes";
import { formatRuntime } from "@/lib/utils";
import { getResolvedMovies } from "@/lib/resolve-movies";

export function generateStaticParams() {
  return cinemas.map((cinema) => ({ slug: cinema.slug }));
}

export default async function CinemaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cinema = getCinemaBySlug(slug);
  if (!cinema) notFound();

  const movies = await getResolvedMovies();
  const branchMovies = movies.filter((movie) => movie.cinemas.includes(cinema.slug));
  const todaySessions = showtimes.filter((showtime) => showtime.cinemaSlug === cinema.slug && showtime.dayOffset === 0);
  const heroImage = cinema.image ?? "/assets/placeholders/cinema-placeholder.svg";

  return (
    <>
      <SiteHeader overlay />
      <main>
        <section className="relative min-h-[560px] overflow-hidden pt-24">
          <div className="absolute inset-0">
            <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover" aria-hidden="true" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,7,6,0.92)_0%,rgba(18,16,15,0.70)_42%,rgba(18,16,15,0.18)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-century-black to-transparent" />
          </div>
          <div className="relative mx-auto max-w-[1440px] px-4 pb-20 pt-20 sm:px-6 lg:px-8">
            <div className="max-w-2xl rounded-2xl border border-white/15 bg-black/58 p-6 text-white shadow-[0_28px_90px_rgba(0,0,0,0.32)] backdrop-blur-md sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-century-yellow">Century Cinemax</p>
              <h1 className="mt-4 font-heading text-5xl font-extrabold tracking-tight text-white text-balance sm:text-7xl">{cinema.displayName}</h1>
              <p className="mt-5 flex items-start gap-2 text-base leading-7 text-[#E8E1DA]">
                <MapPin className="mt-1 size-5 flex-none text-century-red" aria-hidden="true" />
                {cinema.address}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {cinema.formats.map((format) => (
                  <FormatBadge key={format} format={format} surface="hero" size="sm" />
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/movies?cinema=${cinema.slug}`} className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow">
                  Show Movies Here
                </Link>
                <Link href="/contact" className="rounded-full bg-white/[0.10] px-5 py-3 text-sm font-extrabold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.14)]">
                  Contact Branch
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="relative -mt-12 mx-auto grid max-w-[1440px] gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow">
            <h2 className="font-heading text-3xl font-extrabold text-century-text">Today At This Cinema</h2>
            <div className="mt-5 grid gap-3">
              {todaySessions.length ? (
                todaySessions.slice(0, 5).map((session) => {
                  const movie = movies.find((item) => item.slug === session.movieSlug);
                  const query = new URLSearchParams({
                    movie: session.movieSlug,
                    cinema: cinema.slug,
                    showtime: session.id,
                    date: session.dateKey,
                    time: session.time,
                    format: session.format,
                  });
                  return (
                    <Link
                      key={session.id}
                      href={`/booking-demo?${query}`}
                      className="flex flex-col gap-3 rounded-xl bg-century-panel-soft p-4 shadow-[0_0_0_1px_var(--century-border)] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-red sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span>
                        <span className="block font-heading text-lg font-extrabold text-century-text">{movie?.title ?? session.movieSlug}</span>
                        <span className="mt-1 block text-sm font-semibold text-century-muted">{session.screen} / {session.formats.join(" / ")}</span>
                      </span>
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-century-yellow px-3 py-1.5 text-xs font-extrabold text-black tabular">{session.time}</span>
                        <span className="rounded-full bg-century-panel px-3 py-1.5 text-xs font-bold text-century-muted shadow-[0_0_0_1px_var(--century-border)]">Book</span>
                      </span>
                    </Link>
                  );
                })
              ) : (
                <div className="rounded-xl bg-century-panel-soft p-4 text-sm text-century-muted shadow-[0_0_0_1px_var(--century-border)]">
                  Today&rsquo;s sessions are being prepared. Browse all movies for this branch.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow">
            <h2 className="font-heading text-3xl font-extrabold text-century-text">Facilities & Formats</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {cinema.features.map((feature) => (
                <div key={feature} className="rounded-xl bg-century-panel-soft p-4 text-sm font-bold text-century-text shadow-[0_0_0_1px_var(--century-border)]">
                  {feature}
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {cinema.formats.map((format) => (
                <FormatBadge key={format} format={format} surface="card" size="sm" />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-century-red">{cinema.shortLabel} / Now Showing</p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-century-text">Movies At {cinema.displayName}</h2>
            </div>
            <Link href={`/movies?cinema=${cinema.slug}`} className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow">
              Browse All
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {branchMovies.slice(0, 6).map((movie) => {
              const firstSession = showtimes.find((showtime) => showtime.movieSlug === movie.slug && showtime.cinemaSlug === cinema.slug);
              return (
                <article key={movie.slug} className="grid grid-cols-[92px_minmax(0,1fr)] gap-4 rounded-2xl border border-[var(--century-border)] bg-century-panel p-3 shadow-glow">
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-century-panel-soft">
                    <Image
                      src={movie.posterUrl}
                      alt={`${movie.title} poster`}
                      fill
                      sizes="92px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 py-1">
                    <h3 className="font-heading text-lg font-extrabold leading-tight text-century-text text-balance">{movie.title}</h3>
                    <p className="mt-1 text-xs font-semibold text-century-muted tabular">{movie.rating} / {formatRuntime(movie.runtime)}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {movie.formats.slice(0, 3).map((format) => (
                        <FormatBadge key={format} format={format} surface="card" size="xs" />
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {firstSession ? <span className="rounded-full bg-century-panel-soft px-3 py-1.5 text-xs font-extrabold text-century-muted shadow-[0_0_0_1px_var(--century-border)]">{firstSession.time}</span> : null}
                      <Link href={`/movies/${movie.slug}?cinema=${cinema.slug}`} className="rounded-full bg-century-yellow px-3 py-1.5 text-xs font-extrabold text-black">
                        View Times
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="font-heading text-3xl font-extrabold text-century-text">Location & Support</h2>
              <p className="mt-3 text-century-muted">{cinema.address}</p>
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-century-text">
                <Phone className="size-4 text-century-red" aria-hidden="true" />
                {cinema.managerPhone}
              </p>
              <Link href="/contact" className="mt-6 inline-flex rounded-full bg-century-red px-5 py-3 text-sm font-extrabold text-white shadow-red">
                Contact Support
              </Link>
            </div>
            <div className="grid min-h-[260px] place-items-center rounded-2xl bg-century-panel-soft p-6 text-center shadow-[0_0_0_1px_var(--century-border)]">
              <div>
                <Ticket className="mx-auto size-10 text-century-red" aria-hidden="true" />
                <p className="mt-4 font-heading text-2xl font-extrabold text-century-text">Map Preview</p>
                <p className="mt-2 max-w-md text-sm leading-6 text-century-muted">A production map can be connected later. This placeholder keeps the branch page complete without relying on a missing map asset.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
