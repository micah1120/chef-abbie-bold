import { User, Mail, Phone, MapPin, Users, CalendarDays, MessageSquare } from "lucide-react";
import IconField from "@/components/booking/IconField";
import BookingServices from "@/components/booking/BookingServices";
import { MENU_STYLES, buildWorkOrder, formatUsd } from "@/lib/workOrder";

export default function ClientDetailsStep({ form, setForm }) {
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const quote = buildWorkOrder({
    service: form.service,
    menu_style: form.menu_style,
    guest_count: Number(form.guest_count),
    client_name: form.client_name,
    email: form.email,
  });
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Service</p>
        <BookingServices
          value={form.service}
          onChange={(service) => setForm({ ...form, service, menu_style: service === "catering" ? form.menu_style : "" })}
        />
      </div>
      {form.service === "catering" && (
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Menu</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {MENU_STYLES.map((menu) => {
              const on = form.menu_style === menu.key;
              return (
                <button
                  key={menu.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setForm({ ...form, menu_style: menu.key })}
                  className={`rounded-lg border p-3 text-left ${on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground"}`}
                >
                  <span className="block font-heading text-base leading-tight">{menu.short}</span>
                  <span className={`block text-xs mt-1 ${on ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{formatUsd(menu.rateUsd)} per guest</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
        <IconField icon={User} value={form.client_name} onChange={set("client_name")} placeholder="Full name" />
        <IconField icon={Mail} type="email" value={form.email} onChange={set("email")} placeholder="Email" />
        <IconField icon={Phone} type="tel" value={form.phone} onChange={set("phone")} placeholder="Phone" />
        <IconField icon={CalendarDays} type="date" value={form.event_date} onChange={set("event_date")} />
        <IconField icon={Users} type="number" min="1" value={form.guest_count} onChange={set("guest_count")} placeholder="Number of guests" />
        <IconField icon={MapPin} value={form.location} onChange={set("location")} placeholder="Event address or city" />
      </div>
      <IconField icon={MessageSquare} as="textarea" rows={2} value={form.notes} onChange={set("notes")} placeholder="Allergies, preferences or special requests" />
      {quote?.unpriced ? (
        <p className="text-sm">The fee for this appearance is confirmed later. This page does not set a price.</p>
      ) : quote ? (
        <p className="text-sm">
          Estimated total {formatUsd(quote.subtotalUsd)} · deposit {formatUsd(quote.depositUsd)}
          {quote.billedGuests > quote.guests ? ` · billed at the ${quote.minimum}-guest minimum` : ""}
        </p>
      ) : null}
    </div>
  );
}