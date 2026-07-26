"use client";

import Link from "next/link";
import { Check, ChevronRight, CreditCard, QrCode, Smartphone, Ticket, Utensils } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type BookingMovie = {
  slug: string;
  title: string;
};

type BookingCinema = {
  slug: string;
  displayName: string;
};

type BookingDemoClientProps = {
  movie: BookingMovie | null;
  cinema: BookingCinema | null;
  dateLabel: string;
  showtimeLabel: string;
  formatLabel: string;
};

const steps = ["Session", "Seats", "Tickets", "Snacks", "Details", "Payment", "Confirmation"] as const;
const seatIds = Array.from({ length: 56 }, (_, index) => {
  const row = String.fromCharCode(65 + Math.floor(index / 8));
  return `${row}${(index % 8) + 1}`;
});
const takenSeats = new Set(["A7", "B2", "C4", "D6", "F1", "G8"]);
const vipSeats = new Set(["D3", "D4", "D5", "E3", "E4", "E5"]);
const concessions = [
  { id: "popcorn", name: "Popcorn", detail: "Large salted tub", price: 12000 },
  { id: "soda", name: "Soda", detail: "Chilled 500ml drink", price: 6000 },
  { id: "nachos", name: "Nachos", detail: "Cheese dip cup", price: 14000 },
  { id: "combo", name: "Century Combo", detail: "Popcorn, soda, and sweets", price: 26000 },
];

function money(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "UGX", maximumFractionDigits: 0 }).format(value);
}

export function BookingDemoClient({ movie, cinema, dateLabel, showtimeLabel, formatLabel }: BookingDemoClientProps) {
  const [step, setStep] = useState(0);
  const [selectedSeats, setSelectedSeats] = useState<string[]>(["D4", "D5"]);
  const [guest, setGuest] = useState({ name: "Guest Booker", email: "", phone: "" });
  const [paymentMethod, setPaymentMethod] = useState("Mobile Money");
  const [snacks, setSnacks] = useState<Record<string, number>>({ combo: 1 });
  const [detailsError, setDetailsError] = useState("");
  const [ticketActionNote, setTicketActionNote] = useState("");

  const ticketPrice = selectedSeats.some((seat) => vipSeats.has(seat)) ? 35000 : 25000;
  const ticketTotal = selectedSeats.length * ticketPrice;
  const snackTotal = concessions.reduce((total, item) => total + (snacks[item.id] ?? 0) * item.price, 0);
  const total = ticketTotal + snackTotal;
  const canContinue = step !== 1 || selectedSeats.length > 0;
  const bookingRef = useMemo(() => `CCX-${Math.max(selectedSeats.length, 1)}${(movie?.slug ?? "demo").slice(0, 3).toUpperCase()}-2408`, [movie?.slug, selectedSeats.length]);

  function toggleSeat(seat: string) {
    if (takenSeats.has(seat)) return;
    setSelectedSeats((current) => (current.includes(seat) ? current.filter((item) => item !== seat) : current.length < 8 ? [...current, seat] : current));
  }

  function updateSnack(id: string, delta: number) {
    setSnacks((current) => ({ ...current, [id]: Math.max(0, (current[id] ?? 0) + delta) }));
  }

  function continueFlow() {
    if (step === 4) {
      const hasContact = guest.email.trim().length > 0 || guest.phone.trim().length > 0;
      if (!guest.name.trim() || !hasContact) {
        setDetailsError("Enter a guest name and either an email or phone number for the demo ticket.");
        return;
      }
    }

    setDetailsError("");
    setStep((current) => Math.min(steps.length - 1, current + 1));
  }

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section>
          <div className="max-w-3xl">
            <h1 className="font-heading text-5xl font-extrabold tracking-tight text-century-text text-balance sm:text-7xl">Booking Demo</h1>
            <p className="mt-5 text-lg leading-8 text-century-muted">
              Choose seats, add snacks, review a fake payment, and finish with a QR ticket preview. Demo payment only. No real transaction is processed.
            </p>
          </div>

          <nav aria-label="Booking steps" className="mt-10 overflow-x-auto pb-2">
            <ol className="flex min-w-max gap-2">
              {steps.map((label, index) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => setStep(index)}
                    className={cn(
                      "inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-extrabold transition-[background-color,color,scale] duration-150 active:scale-[0.96]",
                      index === step
                        ? "bg-century-red text-white shadow-red"
                        : index < step
                          ? "bg-century-panel text-century-red shadow-[0_0_0_1px_var(--century-border)]"
                          : "bg-century-panel-soft text-century-muted shadow-[0_0_0_1px_var(--century-border)]",
                    )}
                    aria-current={index === step ? "step" : undefined}
                  >
                    {index < step ? <Check className="size-4" aria-hidden="true" /> : null}
                    {label}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-6 rounded-2xl border border-[var(--century-border)] bg-century-panel p-5 shadow-glow sm:p-6">
            {step === 0 ? (
              <div>
                <h2 className="font-heading text-3xl font-extrabold text-century-text">Review Your Session</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Movie", movie?.title ?? "Choose from Movies"],
                    ["Cinema", cinema?.displayName ?? "No cinema selected"],
                    ["Date", dateLabel],
                    ["Showtime", showtimeLabel],
                    ["Format", formatLabel],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-century-panel-soft p-4 shadow-[0_0_0_1px_var(--century-border)]">
                      <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-century-red">{label}</p>
                      <p className="mt-2 font-heading text-xl font-extrabold text-century-text">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 1 ? (
              <div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="font-heading text-3xl font-extrabold text-century-text">Select Seats</h2>
                    <p className="mt-2 text-sm text-century-muted">Selected seats update the ticket summary. VIP seats carry the premium ticket rate.</p>
                  </div>
                  <p className="text-sm font-extrabold text-century-red">{selectedSeats.length}/8 selected</p>
                </div>
                <div className="mt-7 rounded-2xl bg-century-panel-soft p-4 shadow-[0_0_0_1px_var(--century-border)]">
                  <div className="mx-auto h-2 max-w-lg rounded-full bg-gradient-to-r from-transparent via-century-muted/70 to-transparent" />
                  <p className="mt-3 text-center text-xs font-extrabold uppercase tracking-[0.18em] text-century-muted">Screen</p>
                  <div className="mx-auto mt-6 grid max-w-xl grid-cols-8 gap-2">
                    {seatIds.map((seat) => {
                      const selected = selectedSeats.includes(seat);
                      const taken = takenSeats.has(seat);
                      const vip = vipSeats.has(seat);
                      return (
                        <button
                          key={seat}
                          type="button"
                          onClick={() => toggleSeat(seat)}
                          disabled={taken}
                          className={cn(
                            "aspect-square rounded-lg text-[11px] font-extrabold tabular transition-[background-color,color,box-shadow,scale] duration-150 active:scale-[0.94]",
                            selected && "bg-century-yellow text-black shadow-yellow",
                            taken && "cursor-not-allowed bg-century-dim/30 text-century-dim line-through",
                            !selected && !taken && vip && "bg-century-panel text-century-red shadow-[0_0_0_2px_rgba(194,25,28,0.45)]",
                            !selected && !taken && !vip && "bg-century-panel text-century-muted shadow-[0_0_0_1px_var(--century-border)] hover:text-century-text",
                          )}
                          aria-pressed={selected}
                          aria-label={`Seat ${seat}${vip ? " VIP" : ""}${taken ? " taken" : selected ? " selected" : " available"}`}
                        >
                          {seat}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-century-muted">
                    <span className="rounded-full bg-century-panel px-3 py-1.5 shadow-[0_0_0_1px_var(--century-border)]">Available</span>
                    <span className="rounded-full bg-century-yellow px-3 py-1.5 text-black">Selected</span>
                    <span className="rounded-full bg-century-panel px-3 py-1.5 text-century-red shadow-[0_0_0_2px_rgba(194,25,28,0.45)]">VIP</span>
                    <span className="rounded-full bg-century-dim/20 px-3 py-1.5">Taken</span>
                  </div>
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div>
                <h2 className="font-heading text-3xl font-extrabold text-century-text">Tickets</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {[
                    ["Adult", money(25000), "Standard cinema ticket"],
                    ["Child", money(18000), "For eligible family sessions"],
                    ["VIP Upgrade", money(35000), "Applied when VIP seats are selected"],
                  ].map(([title, price, detail]) => (
                    <div key={title} className="rounded-2xl bg-century-panel-soft p-5 shadow-[0_0_0_1px_var(--century-border)]">
                      <Ticket className="size-6 text-century-red" aria-hidden="true" />
                      <h3 className="mt-4 font-heading text-xl font-extrabold text-century-text">{title}</h3>
                      <p className="mt-1 text-sm font-bold text-century-muted">{price}</p>
                      <p className="mt-3 text-sm leading-6 text-century-muted">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div>
                <h2 className="font-heading text-3xl font-extrabold text-century-text">Add Snacks</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {concessions.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-4 rounded-2xl bg-century-panel-soft p-4 shadow-[0_0_0_1px_var(--century-border)]">
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="grid size-12 flex-none place-items-center rounded-xl bg-century-red text-white">
                          <Utensils className="size-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-heading text-lg font-extrabold text-century-text">{item.name}</h3>
                          <p className="text-sm text-century-muted">{item.detail} / {money(item.price)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => updateSnack(item.id, -1)} className="grid size-9 place-items-center rounded-full bg-century-panel text-century-text shadow-[0_0_0_1px_var(--century-border)]" aria-label={`Remove ${item.name}`}>-</button>
                        <span className="w-6 text-center text-sm font-extrabold tabular text-century-text">{snacks[item.id] ?? 0}</span>
                        <button type="button" onClick={() => updateSnack(item.id, 1)} className="grid size-9 place-items-center rounded-full bg-century-yellow text-black shadow-yellow" aria-label={`Add ${item.name}`}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 4 ? (
              <div>
                <h2 className="font-heading text-3xl font-extrabold text-century-text">Guest Details</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-bold text-century-text">Name</span>
                    <input name="name" autoComplete="name" value={guest.name} onChange={(event) => setGuest({ ...guest, name: event.target.value })} aria-invalid={Boolean(detailsError && !guest.name.trim())} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 text-century-text" />
                  </label>
                  <label className="block">
                    <span className="text-sm font-bold text-century-text">Phone</span>
                    <input name="tel" type="tel" inputMode="tel" autoComplete="tel" value={guest.phone} onChange={(event) => setGuest({ ...guest, phone: event.target.value })} aria-invalid={Boolean(detailsError && !guest.phone.trim() && !guest.email.trim())} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 text-century-text" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="text-sm font-bold text-century-text">Email</span>
                    <input name="email" type="email" autoComplete="email" spellCheck={false} value={guest.email} onChange={(event) => setGuest({ ...guest, email: event.target.value })} aria-invalid={Boolean(detailsError && !guest.phone.trim() && !guest.email.trim())} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 text-century-text" />
                  </label>
                </div>
                {detailsError ? (
                  <p className="mt-4 rounded-xl bg-century-panel-soft p-4 text-sm font-bold text-century-red shadow-[0_0_0_1px_var(--century-border)]" aria-live="polite">
                    {detailsError}
                  </p>
                ) : (
                  <p className="mt-4 text-sm font-semibold text-century-muted">Details stay in this browser demo. No account or backend profile is created.</p>
                )}
              </div>
            ) : null}

            {step === 5 ? (
              <div>
                <h2 className="font-heading text-3xl font-extrabold text-century-text">Demo Payment</h2>
                <p className="mt-2 text-sm font-bold text-century-red">Demo payment only. No real transaction is processed.</p>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {[
                    ["Mobile Money", Smartphone],
                    ["Card", CreditCard],
                    ["Voucher/Gift Card", Ticket],
                  ].map(([label, Icon]) => (
                    <button
                      key={label as string}
                      type="button"
                      onClick={() => setPaymentMethod(label as string)}
                      className={cn(
                        "rounded-2xl p-5 text-left shadow-[0_0_0_1px_var(--century-border)] transition-[background-color,color,scale] duration-150 active:scale-[0.98]",
                        paymentMethod === label ? "bg-century-red text-white shadow-red" : "bg-century-panel-soft text-century-text",
                      )}
                    >
                      <Icon className="size-7" aria-hidden="true" />
                      <span className="mt-4 block font-heading text-lg font-extrabold">{label as string}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 6 ? (
              <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                <div>
                  <h2 className="font-heading text-3xl font-extrabold text-century-text">Your Demo Ticket Is Ready.</h2>
                  <p className="mt-3 text-century-muted">This QR ticket is a product preview for the pitch demo. Demo payment only. No real transaction is processed.</p>
                  <div className="mt-6 space-y-2 text-sm text-century-muted">
                    <p><span className="font-bold text-century-text">Reference:</span> {bookingRef}</p>
                    <p><span className="font-bold text-century-text">Seats:</span> {selectedSeats.join(", ") || "No seats selected"}</p>
                    <p><span className="font-bold text-century-text">Method:</span> {paymentMethod}</p>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href="/movies" className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow">Back to Movies</Link>
                    <Link href="/booking-demo" className="rounded-full bg-century-panel-soft px-5 py-3 text-sm font-extrabold text-century-text shadow-[0_0_0_1px_var(--century-border)]">Book Another Ticket</Link>
                    <button
                      type="button"
                      onClick={() => setTicketActionNote("Download Ticket is a demo action. Production can generate a wallet pass or PDF ticket.")}
                      className="rounded-full bg-century-panel-soft px-5 py-3 text-sm font-extrabold text-century-text shadow-[0_0_0_1px_var(--century-border)]"
                    >
                      Download Ticket
                    </button>
                    <button
                      type="button"
                      onClick={() => setTicketActionNote("Add to Calendar is a demo action. Production can create an .ics calendar file.")}
                      className="rounded-full bg-century-panel-soft px-5 py-3 text-sm font-extrabold text-century-text shadow-[0_0_0_1px_var(--century-border)]"
                    >
                      Add to Calendar
                    </button>
                  </div>
                  {ticketActionNote ? (
                    <p className="mt-4 rounded-xl bg-century-panel-soft p-4 text-sm font-bold text-century-text shadow-[0_0_0_1px_var(--century-border)]" aria-live="polite">
                      {ticketActionNote}
                    </p>
                  ) : null}
                </div>
                <div className="rounded-2xl bg-[#fffaf2] p-5 text-[#191413] shadow-[0_0_0_1px_rgba(33,28,26,0.14),0_20px_60px_rgba(0,0,0,0.16)]">
                  <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-4">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-century-red">Century Cinemax</p>
                      <h3 className="mt-1 font-heading text-2xl font-extrabold">{movie?.title ?? "Demo Movie"}</h3>
                    </div>
                    <QrCode className="size-8 text-century-red" aria-hidden="true" />
                  </div>
                  <div className="mt-5 grid aspect-square grid-cols-7 gap-1 rounded-xl bg-white p-4">
                    {Array.from({ length: 49 }, (_, index) => (
                      <span key={index} className={(index * 5) % 7 === 0 || index % 4 === 0 || index === 24 ? "bg-black" : "bg-white"} />
                    ))}
                  </div>
                  <p className="mt-4 text-sm font-bold">{cinema?.displayName ?? "Selected Cinema"} / {dateLabel} / {showtimeLabel} / {formatLabel}</p>
                </div>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--century-border)] pt-5">
              <button
                type="button"
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0}
                className="rounded-full bg-century-panel-soft px-5 py-3 text-sm font-extrabold text-century-text shadow-[0_0_0_1px_var(--century-border)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Back
              </button>
              <button
                type="button"
                onClick={continueFlow}
                disabled={!canContinue || step === steps.length - 1}
                className="inline-flex items-center gap-2 rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow disabled:cursor-not-allowed disabled:opacity-50"
              >
                {step === 5 ? "Create Demo Ticket" : "Continue"} <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <aside className="h-fit rounded-2xl border border-[var(--century-border)] bg-century-panel p-5 shadow-glow lg:sticky lg:top-24">
          <h2 className="font-heading text-2xl font-extrabold text-century-text">Order Summary</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4"><span className="text-century-muted">Movie</span><span className="font-bold text-century-text">{movie?.title ?? "Choose movie"}</span></div>
            <div className="flex justify-between gap-4"><span className="text-century-muted">Cinema</span><span className="font-bold text-century-text">{cinema?.displayName ?? "Pending"}</span></div>
            <div className="flex justify-between gap-4"><span className="text-century-muted">Format</span><span className="font-bold text-century-text">{formatLabel}</span></div>
            <div className="flex justify-between gap-4"><span className="text-century-muted">Seats</span><span className="font-bold text-century-text">{selectedSeats.length ? selectedSeats.join(", ") : "None"}</span></div>
            <div className="flex justify-between gap-4"><span className="text-century-muted">Tickets</span><span className="font-bold text-century-text">{money(ticketTotal)}</span></div>
            <div className="flex justify-between gap-4"><span className="text-century-muted">Snacks</span><span className="font-bold text-century-text">{money(snackTotal)}</span></div>
          </div>
          <div className="mt-5 rounded-xl bg-century-panel-soft p-4 shadow-[0_0_0_1px_var(--century-border)]">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-century-red">Total</p>
            <p className="mt-1 font-heading text-3xl font-extrabold text-century-text">{money(total)}</p>
          </div>
          <p className="mt-4 text-xs leading-5 text-century-muted">Frontend-only booking simulation. No seat lock, account, or payment is created.</p>
        </aside>
      </div>
    </main>
  );
}
