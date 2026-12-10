/** Edit this file to update the public events calendar and appearance listings. */

/** Add entries here when dates are confirmed — the Events page lists these automatically. */
export const EVENTS = [];

/** Shown on the Events page when EVENTS is empty — remove once real listings are added. */
export const SAMPLE_EVENT = {
  id: "sample-spring-garden-tasting",
  category: "event",
  title: "Spring Garden Tasting",
  kind: "Private chef",
  startsOn: "2026-04-12",
  startTime: "6:30 PM",
  endTime: "9:30 PM",
  location: "East Bay & Peninsula",
  description:
    "A seasonally driven tasting menu for tables of 2–12 — asparagus, lamb, and citrus composed after a short discovery call.",
  status: "open",
  contactService: "private_chef",
  image: "/images/private-chef-table.png",
};

export function getUpcomingEvents() {
  const upcoming = EVENTS.filter((e) => e.category === "event");
  if (upcoming.length > 0) return { items: upcoming, sample: false };
  return { items: [SAMPLE_EVENT], sample: true };
}

export const STATUS_LABELS = {
  open: "Open for inquiry",
  announced: "On the scene",
  waitlist: "Waitlist",
  soldout: "Fully booked",
};

export function getEventsByCategory(category) {
  return EVENTS.filter((e) => e.category === category);
}