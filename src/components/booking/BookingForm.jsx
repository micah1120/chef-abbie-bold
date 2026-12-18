import { useState } from "react";
import { format } from "date-fns";
import { Loader2, User, Mail, Phone, MessageSquare, UtensilsCrossed, CalendarDays, Contact, ArrowLeft, ArrowRight, Users, MapPin } from "lucide-react";
import StepIndicator from "./StepIndicator";

const STEPS = ["Service", "Day & time", "Details"];
import { formErrorMessage, postForm } from "@/lib/formsApi";
import BookingServices from "./BookingServices";
import BookingSchedule from "./BookingSchedule";
import IconField from "./IconField";
import PillLink from "@/components/site/PillLink";

const Step = ({ icon: Icon, title, children }) => (
  <div>
    <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
      <Icon className="booking-step-icon h-4 w-4 text-foreground" /> {title}
    </p>
    {children}
  </div>
);

export default function BookingForm({ onSent }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [date, setDate] = useState();
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", guest_count: "", location: "", message: "" });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const next = () => {
    if (step === 0 && !service) return setError("Please choose a service.");
    if (step === 1 && (!date || !time)) return setError("Please pick a day and time.");
    setError("");
    setStep(step + 1);
  };

  const back = () => {
    setError("");
    setStep(step - 1);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (step < 2) return next();
    if (!form.guest_count || Number(form.guest_count) < 1 || !form.location.trim()) {
      return setError("Please enter the number of guests and the city.");
    }
    setError("");
    setSending(true);
    try {
      await postForm("/api/submit-booking", {
        ...form,
        service,
        guest_count: Number(form.guest_count),
        location: form.location.trim(),
        event_date: format(date, "yyyy-MM-dd"),
        event_time: time,
      });
      onSent(form.name);
    } catch (err) {
      setError(formErrorMessage(err, "Something went wrong sending your request. Please try again."));
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <StepIndicator steps={STEPS} current={step} />
      {step === 0 && <Step icon={UtensilsCrossed} title="Choose a service"><BookingServices value={service} onChange={setService} /></Step>}
      {step === 1 && (
        <Step icon={CalendarDays} title="Pick a day & time">
          <BookingSchedule date={date} time={time} onDate={setDate} onTime={setTime} />
        </Step>
      )}
      {step === 2 && <Step icon={Contact} title="Your details">
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
          <IconField icon={User} required value={form.name} onChange={set("name")} placeholder="Your name" />
          <IconField icon={Mail} type="email" required value={form.email} onChange={set("email")} placeholder="Email" />
          <IconField icon={Phone} type="tel" value={form.phone} onChange={set("phone")} placeholder="Phone" />
          <IconField icon={Users} type="number" min="1" required value={form.guest_count} onChange={set("guest_count")} placeholder="Number of guests" />
          <IconField icon={MapPin} required value={form.location} onChange={set("location")} placeholder="City" />
          <IconField icon={MessageSquare} as="textarea" rows={2} value={form.message} onChange={set("message")} placeholder="A short note (optional)" />
        </div>
      </Step>}
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="flex items-center justify-between gap-3 pt-2">
        {step > 0 ? (
          <PillLink key="back" data-variant="outline" className="booking-nav-btn" onClick={back} disabled={sending}>
            <ArrowLeft className="w-4 h-4" /> Back
          </PillLink>
        ) : (
          <span />
        )}
        {step < 2 ? (
          <PillLink
            key="next"
            variant="solid"
            data-variant="solid"
            data-booking-action="next"
            className="booking-nav-btn"
            onClick={next}
          >
            Next <ArrowRight className="w-4 h-4" />
          </PillLink>
        ) : (
          <PillLink key="submit" type="submit" variant="solid" data-variant="solid" className="booking-nav-btn" disabled={sending}>
            {sending && <Loader2 className="w-4 h-4 animate-spin" />}
            {sending ? "Sending" : "Request Booking"}
          </PillLink>
        )}
      </div>
    </form>
  );
}