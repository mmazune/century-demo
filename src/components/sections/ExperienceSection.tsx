import Image from "next/image";
import Link from "next/link";
import { FormatBadge } from "@/components/movie/FormatBadge";

export function ExperienceSection() {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-century-panel shadow-glow">
        <Image
          src="/assets/facilities/hall-arena-standard.jpg"
          alt="Century Cinemax premium cinema hall"
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/30 to-transparent" />
        <div className="absolute bottom-8 left-6 max-w-md sm:left-8">
          <h2 className="font-heading text-4xl font-extrabold text-white text-balance">Premium formats, sharper nights.</h2>
          <p className="mt-4 text-[#E8E1DA] text-pretty">
            Find the right screen for date night, family weekends, premieres, and big-format cinema moments.
          </p>
        </div>
      </div>
      <div className="grid content-center gap-4">
        {[
          { title: "IMAX scale", href: "/movies?format=IMAX", formats: ["IMAX", "2D"] as const },
          { title: "Dolby sessions", href: "/movies?format=Dolby+Atmos", formats: ["Dolby Atmos", "Dolby Vision"] as const },
          { title: "VIP booking", href: "/movies?format=VIP", formats: ["VIP", "Premiere"] as const },
        ].map((item) => (
          <Link key={item.title} href={item.href} className="rounded-2xl border border-[rgba(33,28,26,0.14)] bg-[#FFF8ED] p-6 shadow-[0_16px_44px_rgba(54,37,24,0.12)] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(54,37,24,0.18)]">
            <h3 className="font-heading text-xl font-extrabold text-[#191413]">{item.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.formats.map((format) => (
                <FormatBadge key={format} format={format} surface="light" size="md" />
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
