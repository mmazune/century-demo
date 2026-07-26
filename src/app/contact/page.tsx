import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { cinemas } from "@/data/cinemas";

export default async function ContactPage({ searchParams }: { searchParams?: Promise<Record<string, string | undefined>> }) {
  const params = (await searchParams) ?? {};

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h1 className="font-heading text-5xl font-extrabold tracking-tight text-century-text text-balance sm:text-7xl">Contact Century</h1>
            <p className="mt-5 text-lg leading-8 text-century-muted">
              Need help choosing a cinema or showtime? Contact Century Cinemax for bookings, group events, private hire, and branch support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="https://wa.me/256786224908" className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black">
                Chat on WhatsApp
              </Link>
              <Link href="/booking-demo" className="rounded-full bg-century-panel-soft px-5 py-3 text-sm font-extrabold text-century-text shadow-[0_0_0_1px_var(--century-border)]">
                Try booking demo
              </Link>
            </div>
          </div>
          <ContactForm initialTopic={params.topic} />
        </div>

        <section id="faq" className="mt-16 grid gap-4 md:grid-cols-3">
          {cinemas.map((cinema) => (
            <div key={cinema.slug} className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow">
              <h2 className="font-heading text-2xl font-extrabold text-century-text">{cinema.displayName}</h2>
              <p className="mt-3 text-sm leading-6 text-century-muted">{cinema.address}</p>
              <p className="mt-2 text-sm font-bold text-century-text">{cinema.managerPhone}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
