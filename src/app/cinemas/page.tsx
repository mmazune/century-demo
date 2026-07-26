import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FormatBadge } from "@/components/movie/FormatBadge";
import { cinemas } from "@/data/cinemas";

export default function CinemasPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-heading text-5xl font-extrabold tracking-tight text-century-text text-balance sm:text-7xl">Cinemas across Kampala</h1>
          <p className="mt-5 text-lg leading-8 text-century-muted">
            Pick Acacia, Arena, or Metroplex, then browse the films and sessions available at that branch.
          </p>
        </div>
        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          {cinemas.map((cinema) => (
            <article id={cinema.slug} key={cinema.slug} className="overflow-hidden rounded-2xl border border-[var(--century-border)] bg-century-panel shadow-glow">
              <div className="relative aspect-[16/10]">
                <Image
                  src={cinema.image ?? "/assets/placeholders/cinema-placeholder.svg"}
                  alt={`${cinema.displayName} exterior or cinema placeholder`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
              </div>
              <div className="p-6">
                <h2 className="font-heading text-3xl font-extrabold text-century-text">{cinema.displayName}</h2>
                <p className="mt-3 text-sm leading-6 text-century-muted">{cinema.address}</p>
                <p className="mt-1 text-sm font-semibold text-century-text">{cinema.managerPhone}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cinema.formats.map((format) => (
                    <FormatBadge key={format} format={format} surface="card" />
                  ))}
                </div>
                <ul className="mt-5 space-y-2 text-sm text-century-muted">
                  {cinema.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/movies?cinema=${cinema.slug}`} className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black">
                    Show movies here
                  </Link>
                  <Link href={`/cinemas/${cinema.slug}`} className="rounded-full bg-century-panel-soft px-5 py-3 text-sm font-extrabold text-century-text shadow-[0_0_0_1px_var(--century-border)]">
                    View Cinema
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
