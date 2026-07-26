import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AppPromoSection } from "@/components/sections/AppPromoSection";

export default function AppPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-20">
        <AppPromoSection headingLevel="h1" />
        <section className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Browse", "Find films, showtimes, formats, and branch availability in one place."],
              ["Book", "Select your cinema, date, showtime, seats, and snacks in a tight mobile flow."],
              ["Enter", "Keep a demo QR ticket ready for the door, with real tickets planned for a later backend phase."],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow">
                <h2 className="font-heading text-2xl font-extrabold text-century-text">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-century-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
