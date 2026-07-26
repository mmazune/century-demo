"use client";

import { useState } from "react";

const topics = ["General support", "Private hire", "Group booking", "App waitlist"] as const;

function topicFromQuery(value?: string) {
  return value === "app-waitlist" ? "App waitlist" : "General support";
}

export function ContactForm({ initialTopic }: { initialTopic?: string }) {
  const [topic, setTopic] = useState<(typeof topics)[number]>(topicFromQuery(initialTopic));
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="rounded-2xl border border-[var(--century-border)] bg-century-panel p-6 shadow-glow"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-bold text-century-text">Name</span>
          <input name="name" autoComplete="name" className="mt-2 min-h-12 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 text-century-text" required />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-century-text">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            className="mt-2 min-h-12 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 text-century-text"
            required
          />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="text-sm font-bold text-century-text">Inquiry type</span>
        <select
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value as (typeof topics)[number])}
          className="mt-2 min-h-12 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 text-century-text"
        >
          {topics.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="mt-4 block">
        <span className="text-sm font-bold text-century-text">Message</span>
        <textarea name="message" rows={6} autoComplete="off" className="mt-2 w-full rounded-xl border border-[var(--century-border)] bg-century-panel-soft px-4 py-3 text-century-text" required />
      </label>
      <button type="submit" className="mt-5 inline-flex rounded-full bg-century-red px-5 py-3 text-sm font-extrabold text-white shadow-red transition-[scale] duration-150 active:scale-[0.96]">
        Submit demo inquiry
      </button>
      <p className="mt-4 text-sm font-semibold text-century-muted">
        Demo contact form. No message is sent to a live backend; production can connect email, CRM, or ticket routing later.
      </p>
      {submitted ? (
        <p className="mt-4 rounded-xl bg-century-panel-soft p-4 text-sm font-bold text-century-text shadow-[0_0_0_1px_var(--century-border)]" aria-live="polite">
          Demo inquiry saved on screen for {topic}. A real support workflow can be connected in production.
        </p>
      ) : null}
    </form>
  );
}
