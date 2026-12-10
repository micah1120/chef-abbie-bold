import { useState } from "react";
import { User, Mail, Phone, DollarSign, MessageSquare, Loader2, CheckCircle2 } from "lucide-react";
import { submitPayment } from "@/lib/submissions";
import IconField from "@/components/booking/IconField";
import PillLink from "@/components/site/PillLink";

const EMPTY = { name: "", email: "", phone: "", amount: "", note: "" };

export default function PaymentForm() {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const amount = Number(form.amount);
    if (!form.name.trim() || !/\S+@\S+\.\S+/.test(form.email)) return setError("Please enter your name and a valid email.");
    if (!(amount > 0)) return setError("Please enter an amount greater than $0.");
    setError("");
    setBusy(true);
    try {
      await submitPayment({ ...form, amount });
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (done) return (
    <div className="text-center py-6">
      <CheckCircle2 className="w-10 h-10 mx-auto" />
      <h3 className="text-3xl leading-tight mt-4">Thank you, {form.name.split(" ")[0]}.</h3>
      <p className="text-sm text-muted-foreground leading-7 mt-3 max-w-md mx-auto">
        Your payment request for ${Number(form.amount).toFixed(2)} was received. Chef Abbie will follow up with how to complete it.
      </p>
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
        <IconField icon={User} value={form.name} onChange={set("name")} placeholder="Full name" />
        <IconField icon={Mail} type="email" value={form.email} onChange={set("email")} placeholder="Email" />
        <IconField icon={Phone} type="tel" value={form.phone} onChange={set("phone")} placeholder="Phone" />
        <IconField icon={DollarSign} type="number" min="1" step="0.01" value={form.amount} onChange={set("amount")} placeholder="Amount (USD)" />
      </div>
      <IconField icon={MessageSquare} as="textarea" rows={2} value={form.note} onChange={set("note")} placeholder="What is this payment for? (event date, invoice #)" />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div className="text-center pt-2">
        <PillLink type="submit" variant="solid" disabled={busy}>
          {busy && <Loader2 className="w-4 h-4 animate-spin" />} Submit Payment
        </PillLink>
      </div>
    </form>
  );
}