import { User, Mail, Phone, MapPin, Users, CalendarDays, MessageSquare } from "lucide-react";
import IconField from "@/components/booking/IconField";
import BookingServices from "@/components/booking/BookingServices";

export default function ClientDetailsStep({ form, setForm }) {
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Service</p>
        <BookingServices value={form.service} onChange={(service) => setForm({ ...form, service })} />
      </div>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
        <IconField icon={User} value={form.client_name} onChange={set("client_name")} placeholder="Full name" />
        <IconField icon={Mail} type="email" value={form.email} onChange={set("email")} placeholder="Email" />
        <IconField icon={Phone} type="tel" value={form.phone} onChange={set("phone")} placeholder="Phone" />
        <IconField icon={CalendarDays} type="date" value={form.event_date} onChange={set("event_date")} />
        <IconField icon={Users} type="number" min="1" value={form.guest_count} onChange={set("guest_count")} placeholder="Number of guests" />
        <IconField icon={MapPin} value={form.location} onChange={set("location")} placeholder="Event address or city" />
      </div>
      <IconField icon={MessageSquare} as="textarea" rows={2} value={form.notes} onChange={set("notes")} placeholder="Allergies, preferences or special requests" />
    </div>
  );
}