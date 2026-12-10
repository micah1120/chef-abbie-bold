import { format } from "date-fns";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Clock } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { STATUS_LABELS } from "@/lib/events";

function formatWhen(event) {
  if (event.dateLabel) return event.dateLabel;
  if (!event.startsOn) return "Date TBA";
  const day = format(new Date(`${event.startsOn}T00:00:00`), "MMMM d, yyyy");
  return event.time ? `${day} · ${event.time}` : day;
}

export default function V2EventCard({ event, index }) {
  const href = event.contactService
    ? `/contact?service=${encodeURIComponent(event.contactService)}`
    : "/contact";

  return (
    <Reveal delay={(index % 2) * 0.08}>
      <article className="group flex h-full flex-col border border-border/80 bg-card p-6 transition-colors hover:border-primary/40 lg:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted-foreground">{event.kind}</span>
          <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
            {STATUS_LABELS[event.status] ?? event.status}
          </span>
        </div>
        <h3 className="font-hand mt-4 text-2xl font-semibold leading-snug lg:text-3xl">{event.title}</h3>
        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
            {formatWhen(event)}
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
            {event.location}
          </p>
        </div>
        <p className="mt-4 flex-1 text-sm leading-7 text-foreground/90">{event.description}</p>
        <Link
          to={href}
          className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:text-primary/70"
        >
          Inquire about this date
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </article>
    </Reveal>
  );
}