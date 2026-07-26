import Link from "next/link";

const faqs = ["How do I buy tickets?", "Can I book without an account?", "How do I redeem a voucher?", "Which cinema is near me?"];

export function FaqContactTeaser() {
  return (
    <section id="faq" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
        <div>
          <h2 className="font-heading text-3xl font-extrabold text-century-text">Need help choosing a cinema or showtime?</h2>
          <p className="mt-4 text-century-muted">Contact Century Cinemax for bookings, group events, private hire, and branch support.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow">
              Contact support
            </Link>
            <Link href="https://wa.me/256786224908" className="rounded-full bg-century-panel-soft px-5 py-3 text-sm font-extrabold text-century-text shadow-[0_0_0_1px_var(--century-border)]">
              Chat on WhatsApp
            </Link>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {faqs.map((faq) => (
            <Link key={faq} href="/faq" className="rounded-xl bg-century-panel-soft p-4 text-sm font-bold text-century-text shadow-[0_0_0_1px_var(--century-border)] transition-[background-color,color] duration-150 hover:text-century-red">
              {faq}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
