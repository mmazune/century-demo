import Link from "next/link";
import { QrCode, Armchair, CalendarDays } from "lucide-react";

function PhoneScreen({ type }: { type: "schedule" | "seats" | "ticket" }) {
  return (
    <div className="relative h-[420px] w-[210px] overflow-hidden rounded-[30px] bg-[#080808] p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_30px_80px_rgba(0,0,0,0.6)]">
      <div className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
      <div className="h-full rounded-[22px] bg-gradient-to-b from-[#161616] to-[#050505] p-4">
        <div className="mt-7 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-century-red">Century</span>
          <span className="size-7 rounded-full bg-century-yellow" />
        </div>
        {type === "schedule" ? (
          <div className="mt-8">
            <CalendarDays className="size-8 text-century-yellow" aria-hidden="true" />
            <h3 className="mt-4 font-heading text-2xl font-extrabold text-white">Tonight</h3>
            <div className="mt-5 space-y-3">
              {["7:45 PM", "8:20 PM", "10:15 PM"].map((time) => (
                <div key={time} className="rounded-xl bg-white/[0.07] px-3 py-3 text-sm font-bold text-white tabular">
                  {time}
                </div>
              ))}
            </div>
          </div>
        ) : null}
        {type === "seats" ? (
          <div className="mt-8">
            <Armchair className="size-8 text-century-yellow" aria-hidden="true" />
            <h3 className="mt-4 font-heading text-2xl font-extrabold text-white">Seats</h3>
            <div className="mt-6 grid grid-cols-5 gap-2">
              {Array.from({ length: 30 }, (_, index) => (
                <span
                  key={index}
                  className={index === 12 || index === 13 ? "h-5 rounded bg-century-yellow" : index % 7 === 0 ? "h-5 rounded bg-century-red/80" : "h-5 rounded bg-white/[0.12]"}
                />
              ))}
            </div>
          </div>
        ) : null}
        {type === "ticket" ? (
          <div className="mt-8">
            <QrCode className="size-8 text-century-yellow" aria-hidden="true" />
            <h3 className="mt-4 font-heading text-2xl font-extrabold text-white">QR Ticket</h3>
            <div className="mt-6 grid aspect-square grid-cols-5 gap-1 rounded-xl bg-white p-4">
              {Array.from({ length: 25 }, (_, index) => (
                <span key={index} className={(index * 7) % 5 === 0 || index % 3 === 0 ? "bg-black" : "bg-white"} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function AppPromoSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" } = {}) {
  const Heading = headingLevel;

  return (
    <section className="relative overflow-hidden bg-[#2A0D0E] py-20">
      <div className="absolute inset-y-0 left-0 w-2 bg-century-red" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <Heading className="font-heading text-4xl font-extrabold tracking-tight text-white text-balance sm:text-5xl">
            Book faster with the Century app.
          </Heading>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#E8E1DA] text-pretty">
            Browse movies, choose your cinema, select seats, add snacks, and keep your QR ticket ready at the door.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Fast booking", "Saved cinema", "Seat selection", "Digital tickets"].map((feature) => (
              <div key={feature} className="rounded-xl bg-white/[0.08] px-4 py-3 text-sm font-bold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
                {feature}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/app" className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow transition-[background-color,scale] duration-150 active:scale-[0.96]">
              Explore the app concept
            </Link>
            <Link href="/contact?topic=app-waitlist" className="rounded-full bg-white/[0.08] px-5 py-3 text-sm font-extrabold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)] transition-[background-color,scale] duration-150 hover:bg-white/[0.13] active:scale-[0.96]">
              Join app waitlist
            </Link>
            <Link href="/booking-demo" className="rounded-full bg-white/[0.08] px-5 py-3 text-sm font-extrabold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)] transition-[background-color,scale] duration-150 hover:bg-white/[0.13] active:scale-[0.96]">
              Try demo booking
            </Link>
          </div>
        </div>
        <div className="flex min-h-[520px] items-center justify-center gap-4 overflow-hidden">
          <div className="hidden translate-y-12 lg:block">
            <PhoneScreen type="schedule" />
          </div>
          <div className="-translate-y-4">
            <PhoneScreen type="seats" />
          </div>
          <div className="hidden translate-y-16 md:block">
            <PhoneScreen type="ticket" />
          </div>
        </div>
      </div>
    </section>
  );
}
