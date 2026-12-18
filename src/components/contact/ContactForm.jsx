import { useState } from "react";
import { Loader2 } from "lucide-react";
import { formErrorMessage, postForm } from "@/lib/formsApi";
import ServicePicker from "./ServicePicker";
import LineField from "./LineField";
import PillLink from "@/components/site/PillLink";

const EMPTY = { name: "", email: "", phone: "", event_date: "", guest_count: "", location: "", message: "" };

export default function ContactForm({ initialService, onSent }) {
  const [form, setForm] = useState(EMPTY);
  const [services, setServices] = useState(initialService ? [initialService] : []);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!services.length) return setError("Please choose at least one service.");
    setError("");
    setSending(true);
    try {
      await postForm("/api/submit-contact", {
        ...form,
        guest_count: form.guest_count ? Number(form.guest_count) : undefined,
        event_date: form.event_date || undefined,
        services,
      });
      onSent(form.name);
    } catch (err) {
      setError(formErrorMessage(err, "Something went wrong sending your note. Please try again."));
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-10">
      <div>
        <p className="text-xs text-muted-foreground mb-3">I would love help with</p>
        <ServicePicker value={services} onChange={setServices} />
      </div>
      <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
        <LineField label="Your name" required value={form.name} onChange={set("name")} placeholder="Julia McWilliams" />
        <LineField label="Email" type="email" required value={form.email} onChange={set("email")} placeholder="you@example.com" />
        <LineField label="Phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="(415) 555-0123" />
        <LineField label="Event date" type="date" value={form.event_date} onChange={set("event_date")} />
        <LineField label="Number of guests" type="number" min="1" value={form.guest_count} onChange={set("guest_count")} placeholder="12" />
        <LineField label="Location" value={form.location} onChange={set("location")} placeholder="Oakland, Palo Alto, Mill Valley..." />
      </div>
      <LineField as="textarea" rows={4} label="Tell me about your occasion" value={form.message} onChange={set("message")} placeholder="Dear Abbie, ..." />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <PillLink type="submit" disabled={sending}>
        {sending && <Loader2 className="w-4 h-4 animate-spin" />}
        {sending ? "Sending" : "Send Inquiry"}
      </PillLink>
    </form>
  );
}