"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";

const amounts = [25000, 50000, 100000] as const;
const amountOptions: Array<number | "custom"> = [...amounts, "custom"];

function money(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "UGX", maximumFractionDigits: 0 }).format(value);
}

export default function GiftCardPage() {
  const [amount, setAmount] = useState<number | "custom">(50000);
  const [customAmount, setCustomAmount] = useState("75000");
  const [recipient, setRecipient] = useState("Cinema Guest");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Enjoy a night at Century Cinemax.");
  const [previewed, setPreviewed] = useState(false);
  const displayAmount = useMemo(() => (amount === "custom" ? Number(customAmount || 0) : amount), [amount, customAmount]);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        <section className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-century-red">Century Gift Card</p>
            <h1 className="mt-4 font-heading text-5xl font-extrabold tracking-tight text-century-text text-balance sm:text-7xl">Give the gift of cinema.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-century-muted">
              Build a polished gift card preview for birthdays, date nights, family outings, and private treats. Demo gift card flow. No real purchase is processed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/movies" className="rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow">Browse movies</Link>
              <Link href="/faq" className="rounded-full bg-century-panel-soft px-5 py-3 text-sm font-extrabold text-century-text shadow-[0_0_0_1px_var(--century-border)]">Voucher FAQ</Link>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <form className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow">
              <h2 className="font-heading text-2xl font-extrabold text-century-text">Gift card details</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {amountOptions.map((item) => (
                  <button
                    key={String(item)}
                    type="button"
                    onClick={() => setAmount(item)}
                    className={`min-h-12 rounded-full px-4 text-sm font-extrabold transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${
                      amount === item ? "bg-century-red text-white shadow-red" : "bg-century-panel-soft text-century-text shadow-[0_0_0_1px_var(--century-border)]"
                    }`}
                  >
                    {item === "custom" ? "Custom" : money(item)}
                  </button>
                ))}
              </div>
              {amount === "custom" ? (
                <label className="mt-4 block">
                  <span className="text-sm font-bold text-century-text">Custom amount</span>
                  <input
                    name="custom-amount"
                    value={customAmount}
                    onChange={(event) => setCustomAmount(event.target.value)}
                    inputMode="numeric"
                    autoComplete="off"
                    className="mt-2 min-h-12 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 text-century-text"
                  />
                </label>
              ) : null}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-bold text-century-text">Recipient name</span>
                  <input name="recipient-name" autoComplete="name" value={recipient} onChange={(event) => setRecipient(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 text-century-text" />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-century-text">Recipient email</span>
                  <input name="recipient-email" autoComplete="email" spellCheck={false} value={email} onChange={(event) => setEmail(event.target.value)} type="email" className="mt-2 min-h-12 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 text-century-text" />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="text-sm font-bold text-century-text">Message</span>
                <textarea name="gift-message" autoComplete="off" value={message} onChange={(event) => setMessage(event.target.value)} rows={4} className="mt-2 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 py-3 text-century-text" />
              </label>
              <button type="button" onClick={() => setPreviewed(true)} className="mt-5 rounded-full bg-century-yellow px-5 py-3 text-sm font-extrabold text-black shadow-yellow">
                Preview gift card
              </button>
              <p className="mt-4 text-sm font-semibold text-century-muted">Demo gift card flow. No real purchase is processed.</p>
            </form>

            <aside className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-5 shadow-glow">
              <div className="rounded-2xl bg-[#2a0d0e] p-5 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-century-yellow">Century Cinemax</p>
                <h2 className="mt-8 font-heading text-3xl font-extrabold">Gift Card</h2>
                <p className="mt-2 text-sm text-[#eaded2]">For {recipient || "your guest"}</p>
                <p className="mt-10 font-heading text-4xl font-extrabold text-century-yellow">{money(displayAmount || 0)}</p>
                <p className="mt-5 text-sm leading-6 text-[#eaded2]">{message}</p>
              </div>
              {previewed ? (
                <p className="mt-4 rounded-xl bg-century-panel-soft p-4 text-sm font-bold text-century-text shadow-[0_0_0_1px_var(--century-border)]">
                  Preview ready for {email || "recipient email pending"}.
                </p>
              ) : null}
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
