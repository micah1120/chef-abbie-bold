import { format } from "date-fns";
import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { STATUS_LABELS } from "@/lib/events";

function parseDayParts(startsOn) {
  if (!startsOn) return { day: "—", month: "TBA", longDate: "Date TBA" };
  const d = new Date(`${startsOn}T00:00:00`);
  return {
    day: format(d, "d"),
    month: format(d, "MMM").toUpperCase(),
    longDate: format(d, "MMM d, yyyy").toUpperCase(),
  };
}

function timeRange(event) {
  if (event.startTime && event.endTime) return `${event.startTime} – ${event.endTime}`;
  if (event.time) return event.time;
  return "Time TBA";
}

export default function V2EventCardRow({ event, index, sample = false }) {
  const { day, month, longDate } = parseDayParts(event.startsOn);
  const href = event.contactService
    ? `/contact?service=${encodeURIComponent(event.contactService)}`
    : "/contact";

  return (
    <Reveal delay={(index % 2) * 0.06}>
      <article className="group overflow-hidden rounded-2xl border border-border/60 bg-card shadow-[0_16px_40px_rgb(10_22_40/0.08),0_2px_8px_rgb(10_22_40/0.05)]">
        {sample && (
          <p className="border-b border-primary-foreground/10 bg-primary px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.28em] text-primary-foreground/75 lg:px-8">
            Sample layout — add confirmed dates in{" "}
            <span className="text-primary-foreground">src/lib/events.js</span>
          </p>
        )}
        <div className="flex flex-col gap-8 p-6 lg:flex-row lg:items-center lg:gap-10 lg:p-8 xl:gap-14">
          <div className="flex items-end gap-4 lg:w-20 lg:shrink-0 lg:flex-col lg:items-start lg:gap-1 xl:w-24">
            <span className="font-body text-6xl font-bold tabular-nums leading-none text-primary xl:text-7xl">{day}</span>
            <span className="font-body text-sm font-bold uppercase tracking-[0.35em] text-muted-foreground">{month}</span>
          </div>

          {event.image && (
            <div className="aspect-[5/4] w-full shrink-0 overflow-hidden rounded-xl bg-muted lg:aspect-auto lg:h-56 lg:w-52 xl:h-60 xl:w-60">
              <Image
                src={event.image}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted-foreground">{event.kind}</span>
              <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                {STATUS_LABELS[event.status] ?? event.status}
              </span>
            </div>
            <h3 className="font-hand mt-3 text-2xl font-semibold leading-snug text-primary lg:text-[1.75rem] xl:text-3xl">{event.title}</h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{event.description}</p>

            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.28em] text-muted-foreground">Event details</p>
            <ul className="mt-3 space-y-2.5">
              <li className="flex items-center gap-3 text-sm font-semibold text-primary">
                <CalendarDays className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                {event.dateLabel ? event.dateLabel.toUpperCase() : longDate}
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-primary">
                <Clock className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                {timeRange(event)}
              </li>
              {event.location && (
                <li className="flex items-center gap-3 text-sm font-semibold text-primary">
                  <MapPin className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden />
                  {event.location}
                </li>
              )}
            </ul>

            <Link
              to={href}
              className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:text-primary/70"
            >
              Inquire about this date
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}