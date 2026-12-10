import { useState } from "react";
import { Bell, CalendarDays, MapPin, Sparkles } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { submitEventNotify } from "@/lib/submissions";

export default function V2EventsEmpty() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (busy || !email.trim()) return;
    setBusy(true);
    try {
      await submitEventNotify(email.trim());
      setSent(true);
      setEmail("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="px-5 py-8 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-xl text-center">
        <Reveal>
          <div className="mx-auto flex max-w-sm items-center justify-center gap-6 text-primary">
            <CalendarDays className="h-10 w-10 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
            <MapPin className="h-9 w-9 shrink-0 text-primary/70" strokeWidth={1.75} aria-hidden />
            <Sparkles className="h-9 w-9 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
          </div>
          <h2 className="mt-5 font-body text-2xl font-bold uppercase leading-snug tracking-tight text-primary lg:text-3xl">
            Nothing on the scene just yet
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground lg:text-lg">
            Check back soon to see where Chef Abbie will be next — farmers markets, guest chef nights, community
            dinners, and more around the Bay Area.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Planning something now? I&apos;d love to hear about your date, guest count, and vision.
          </p>

          {sent ? (
            <p className="mt-5 text-base font-medium text-primary">You&apos;re on the list — I&apos;ll reach out when new dates land.</p>
          ) : (
            <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3 sm:mx-auto sm:max-w-md sm:flex-row sm:items-stretch">
              <label className="sr-only" htmlFor="events-notify-email">
                Email for event updates
              </label>
              <input
                id="events-notify-email"
                type="email"
                required
                autoComplete="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-w-0 flex-1 rounded-full border border-border bg-background px-5 py-3 text-sm text-foreground outline-none ring-primary transition-shadow placeholder:text-muted-foreground focus:ring-2"
              />
              <button
                type="submit"
                disabled={busy}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60"
              >
                <Bell className="h-4 w-4" strokeWidth={2} aria-hidden />
                Get notified
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}