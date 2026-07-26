import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FormatBadge } from "@/components/movie/FormatBadge";
import { cinemas } from "@/data/cinemas";
import type { MovieFormat } from "@/types";

const premiumFormats: MovieFormat[] = ["2D", "3D", "IMAX", "Dolby Atmos", "Dolby Vision", "VIP", "Premiere"];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-century-red">About Century Cinemax</p>
            <h1 className="mt-4 font-heading text-5xl font-extrabold tracking-tight text-century-text text-balance sm:text-7xl">Kampala cinema, rebuilt for premium booking.</h1>
          </div>
          <p className="text-lg leading-8 text-century-muted">
            Century Cinemax brings movies, formats, branches, and ticketing into a cleaner digital flow for guests across Acacia Mall, Arena Mall, and Metroplex Mall.
          </p>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          {cinemas.map((cinema) => (
            <Link key={cinema.slug} href={`/cinemas/${cinema.slug}`} className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow transition-[transform] duration-150 hover:-translate-y-0.5">
              <h2 className="font-heading text-2xl font-extrabold text-century-text">{cinema.displayName}</h2>
              <p className="mt-3 text-sm leading-6 text-century-muted">{cinema.address}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {cinema.formats.slice(0, 5).map((format) => (
                  <FormatBadge key={format} format={format} surface="card" size="sm" />
                ))}
              </div>
            </Link>
          ))}
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow">
            <h2 className="font-heading text-3xl font-extrabold text-century-text">Premium formats</h2>
            <p className="mt-3 text-century-muted">The demo highlights IMAX, Dolby, VIP, 3D, Premiere, subtitled, dubbed, and family sessions where each movie and branch supports them.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {premiumFormats.map((format) => (
                <FormatBadge key={format} format={format} surface="card" />
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow">
            <h2 className="font-heading text-3xl font-extrabold text-century-text">Private hire</h2>
            <p className="mt-3 text-century-muted">Groups, premieres, school screenings, and brand events can be directed to contact support in the demo.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/cinemas" className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow">View cinemas</Link>
              <Link href="/booking-demo" className="rounded-full bg-century-red px-5 py-3 text-sm font-extrabold text-white shadow-red">Try booking</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
