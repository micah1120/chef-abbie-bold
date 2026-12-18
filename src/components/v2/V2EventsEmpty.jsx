import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarClock, CalendarHeart, Mail, Sparkles } from "lucide-react";
import { formErrorMessage, postForm } from "@/lib/formsApi";

const EASE = [0.22, 1, 0.36, 1];

const ICONS = [
  { Icon: CalendarClock, label: "Upcoming dates" },
  { Icon: CalendarHeart, label: "Gatherings", featured: true },
  { Icon: Sparkles, label: "New dates" },
];

export default function V2EventsEmpty() {
  const reduceMotion = useReducedMotion();
  const [asking, setAsking] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    if (busy || !email.trim()) return;
    setBusy(true);
    try {
      setError("");
      await postForm("/api/submit-newsletter", { email: email.trim() });
      setSent(true);
      setEmail("");
    } catch (err) {
      setError(formErrorMessage(err, "Could not save that email. Please try again."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="px-5 pb-20 pt-7 text-center lg:px-10 lg:pb-28 lg:pt-10">
      <div className="mx-auto w-full max-w-2xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="mx-auto w-full max-w-md rounded-[28px] bg-background px-6 pb-16 pt-12 shadow-[0_18px_50px_rgb(10_22_40/0.08)] ring-1 ring-border/70 sm:px-10"
        >
          <div className="flex items-center justify-center gap-4">
            {ICONS.map(({ Icon, label, featured }, i) => (
              <motion.div
                key={label}
                initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.85 }}
                animate={
                  reduceMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 1, y: [0, -7, 0], scale: 1 }
                }
                transition={
                  reduceMotion
                    ? { duration: 0.4, delay: 0.35 + i * 0.08 }
                    : {
                        opacity: { duration: 0.45, delay: 0.4 + i * 0.1 },
                        scale: { duration: 0.45, delay: 0.4 + i * 0.1, ease: EASE },
                        y: { duration: 3.4, delay: 0.7 + i * 0.25, repeat: Infinity, ease: "easeInOut" },
                      }
                }
                className="relative"
              >
                {featured && !reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-primary/20"
                    initial={{ scale: 1, opacity: 0.55 }}
                    animate={{ scale: [1, 1.45, 1], opacity: [0.45, 0, 0.45] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
                  />
                )}
                <span
                  className={`relative flex h-14 w-14 items-center justify-center rounded-full shadow-[0_8px_20px_rgb(10_22_40/0.08)] ${
                    featured ? "bg-primary text-primary-foreground" : "bg-background text-foreground/70 ring-1 ring-border"
                  }`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                  <span className="sr-only">{label}</span>
                </span>
              </motion.div>
            ))}
          </div>

          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: EASE }}
            className="mt-8 font-['Iowan_Old_Style',Palatino,'Palatino_Linotype',Georgia,serif] text-3xl tracking-tight text-primary sm:text-4xl"
          >
            Check back soon
          </motion.h2>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65, ease: EASE }}
            className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
          >
            We are lining up the next pop-ups, workshops, and chef&apos;s table evenings. New dates land here first —
            thank you for your patience.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75, ease: EASE }}
            className="mt-8"
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.p
                  key="sent"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="text-sm font-medium text-primary"
                >
                  You&apos;re on the list. I&apos;ll write when new dates land.
                </motion.p>
              ) : asking ? (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mx-auto flex max-w-sm flex-col gap-2 sm:flex-row sm:flex-wrap"
                >
                  <label className="sr-only" htmlFor="events-notify-email">
                    Email for event updates
                  </label>
                  <input
                    id="events-notify-email"
                    type="email"
                    required
                    autoComplete="email"
                    autoFocus
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-w-0 flex-1 rounded-full border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none ring-primary placeholder:text-muted-foreground focus:ring-2"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                    {busy ? "Sending" : "Notify me"}
                  </button>
                  {error ? <p className="text-sm text-destructive sm:basis-full">{error}</p> : null}
                </motion.form>
              ) : (
                <motion.button
                  key="cta"
                  type="button"
                  onClick={() => setAsking(true)}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  whileHover={reduceMotion ? undefined : { scale: 1.03 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_8px_20px_rgb(10_22_40/0.16)]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  Get notified
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
