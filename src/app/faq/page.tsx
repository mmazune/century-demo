import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";

const faqs = [
  ["How do I buy tickets?", "Choose a movie, date, cinema, and session, then continue into the booking demo to pick seats and finish with a QR preview."],
  ["Can I book without an account?", "Yes. The demo supports guest booking details without requiring sign in."],
  ["Can I pay with Mobile Money?", "The payment step shows Mobile Money, card, and voucher options as a frontend demo. No real transaction is processed."],
  ["How do I redeem a voucher?", "Use the Voucher or Gift Card option in the demo payment step. Production voucher validation can be connected later."],
  ["Which cinema is near me?", "Visit the Cinemas page to compare Acacia Mall, Arena Mall, and Metroplex Mall locations."],
  ["Can I book for groups/private hire?", "Yes. Use Contact Support for group bookings, school screenings, premieres, or private hire inquiries."],
  ["Are payments live in this demo?", "No. The booking and gift card flows are frontend-only previews."],
];

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <section className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-century-red">Support</p>
          <h1 className="mt-4 font-heading text-5xl font-extrabold tracking-tight text-century-text text-balance sm:text-7xl">Frequently asked questions.</h1>
          <p className="mt-5 text-lg leading-8 text-century-muted">Clear answers for the demo booking flow, vouchers, branch choice, and payment status.</p>
        </section>

        <section className="mt-12 grid gap-4 lg:grid-cols-2">
          {faqs.map(([question, answer]) => (
            <article key={question} className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow">
              <h2 className="font-heading text-2xl font-extrabold text-century-text">{question}</h2>
              <p className="mt-3 leading-7 text-century-muted">{answer}</p>
            </article>
          ))}
        </section>

        <section className="mt-12 rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow">
          <h2 className="font-heading text-3xl font-extrabold text-century-text">Need help now?</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow">Contact support</Link>
            <Link href="/booking-demo" className="rounded-full bg-century-red px-5 py-3 text-sm font-extrabold text-white shadow-red">Try booking demo</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
