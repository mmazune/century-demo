import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Movies",
    links: [
      { label: "Now Showing", href: "/movies" },
      { label: "Coming Soon", href: "/movies" },
      { label: "Premium Formats", href: "/about" },
    ],
  },
  {
    title: "Cinemas",
    links: [
      { label: "Acacia Mall", href: "/cinemas/acacia" },
      { label: "Arena Mall", href: "/cinemas/arena" },
      { label: "Metroplex Mall", href: "/cinemas/metroplex" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Private Hire", href: "/about" },
      { label: "Gift Cards", href: "/gift-card" },
      { label: "Group Bookings", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Demo Booking", href: "/booking-demo" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1.25fr_2fr]">
        <div>
          <Image
            src="/assets/brand/century-cinemax-logo-light.png"
            alt="Century Cinemax"
            width={188}
            height={48}
            className="h-auto w-[176px]"
          />
          <p className="mt-5 max-w-md text-sm leading-6 text-century-muted">
            Century Cinemax: movies, showtimes, and cinema experiences across Kampala.
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-century-dim">
            Premium booking demo. No real payment is processed.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">{column.title}</h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-century-muted transition-[color] duration-150 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
