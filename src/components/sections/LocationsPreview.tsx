import Image from "next/image";
import Link from "next/link";
import { cinemas } from "@/data/cinemas";
import { FormatBadge } from "@/components/movie/FormatBadge";

export function LocationsPreview() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-heading text-3xl font-extrabold text-century-text sm:text-4xl">Choose your screen</h2>
          <p className="mt-3 max-w-2xl text-century-muted">Three Century Cinemax locations, one fast way to find films and sessions.</p>
        </div>
        <Link href="/cinemas" className="text-sm font-bold text-century-yellow">
          View all cinemas
        </Link>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {cinemas.map((cinema) => (
          <article key={cinema.slug} className="overflow-hidden rounded-2xl border border-[var(--century-border)] bg-century-panel shadow-glow">
            <div className="relative aspect-[16/9] bg-century-panel">
              <Image
                src={cinema.image ?? "/assets/placeholders/cinema-placeholder.svg"}
                alt={`${cinema.displayName} cinema`}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/78 to-transparent" />
            </div>
            <div className="p-5">
              <h3 className="font-heading text-2xl font-extrabold text-century-text">{cinema.displayName}</h3>
              <p className="mt-2 text-sm leading-6 text-century-muted">{cinema.address}</p>
              <p className="mt-1 text-sm font-semibold text-century-text">{cinema.managerPhone}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {cinema.formats.slice(0, 4).map((format) => (
                  <FormatBadge key={format} format={format} surface="card" />
                ))}
              </div>
              <div className="mt-5 flex gap-3">
                <Link href={`/cinemas/${cinema.slug}`} className="rounded-full bg-century-panel-soft px-4 py-2.5 text-sm font-bold text-century-text shadow-[0_0_0_1px_var(--century-border)]">
                  View Cinema
                </Link>
                <Link href={`/movies?cinema=${cinema.slug}`} className="rounded-full bg-century-red px-4 py-2.5 text-sm font-bold text-white">
                  Show movies here
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
