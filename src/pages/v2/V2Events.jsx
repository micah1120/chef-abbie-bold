import { CalendarDays } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import V2PageTitle from "@/components/v2/V2PageTitle";
import V2Cta from "@/components/v2/V2Cta";
import V2EventCard from "@/components/v2/V2EventCard";
import V2EventCardRow from "@/components/v2/V2EventCardRow";
import V2EventsEmpty from "@/components/v2/V2EventsEmpty";
import { getEventsByCategory, getUpcomingEvents } from "@/lib/events";

export default function V2Events() {
  const { items: upcoming, sample: showingSample } = getUpcomingEvents();
  const appearances = getEventsByCategory("appearance");
  const hasAppearances = appearances.length > 0;

  return (
    <>
      <V2PageTitle
        kicker="Events"
        title="On the Scene"
        subtitle="Private dinners, catering seasons, and upcoming appearances across the Bay Area."
      >
        <CalendarDays className="h-9 w-9 lg:h-12 lg:w-12" strokeWidth={1.75} />
      </V2PageTitle>

      {showingSample ? (
        <V2EventsEmpty />
      ) : (
      <section className="px-5 py-7 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <h2 className="font-body text-sm font-bold uppercase tracking-[0.35em] text-primary">Upcoming Events</h2>
            <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
              Dates and menus shift with the seasons. Send a note for availability, guest count, and location.
            </p>
          </Reveal>
          <div className="mt-5 flex flex-col gap-5">
            {upcoming.map((event, i) => (
              <V2EventCardRow key={event.id} event={event} index={i} sample={showingSample && i === 0} />
            ))}
          </div>
        </div>
      </section>
      )}

      {hasAppearances ? (
        <section className="px-5 py-7 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <h2 className="font-body text-sm font-bold uppercase tracking-[0.35em] text-primary">Appearances</h2>
              <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                Community dinners, market demos, and guest chef engagements — where you can catch Chef Abbie in public.
              </p>
            </Reveal>
            <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {appearances.map((event, i) => (
                <V2EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <V2Cta />
    </>
  );
}