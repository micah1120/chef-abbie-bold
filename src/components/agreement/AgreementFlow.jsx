import { useState } from "react";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { createAgreement } from "@/lib/submissions";
import { getTerms } from "@/lib/agreementTerms";
import StepIndicator from "@/components/booking/StepIndicator";
import PillLink from "@/components/site/PillLink";
import ClientDetailsStep from "./ClientDetailsStep";
import AgreementReviewStep from "./AgreementReviewStep";
import PaymentStep from "./PaymentStep";
import AgreementDone from "./AgreementDone";

const STEPS = ["Details", "Agreement", "Payment", "Receipt"];
const EMPTY = { service: "", client_name: "", email: "", phone: "", event_date: "", guest_count: "", location: "", notes: "" };

export default function AgreementFlow() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [terms, setTerms] = useState(null);
  const [signature, setSignature] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [record, setRecord] = useState(null);
  const [emailStatus, setEmailStatus] = useState("sending");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const toAgreement = async () => {
    if (!form.service) return setError("Please choose a service.");
    if (!form.client_name.trim() || !/\S+@\S+\.\S+/.test(form.email)) return setError("Please enter your name and a valid email.");
    setError("");
    setTerms(null);
    setStep(1);
    setTerms(getTerms(form.service));
  };

  const sign = async () => {
    if (!signature.trim() || !agreed) return setError("Please type your name and agree to the terms to sign.");
    setError("");
    setBusy(true);
    try {
      const rec = await createAgreement({
        ...form,
        guest_count: form.guest_count ? Number(form.guest_count) : undefined,
        event_date: form.event_date || undefined,
        signature_name: signature.trim(),
        signed_at: new Date().toISOString(),
        access_code: crypto.randomUUID(),
        status: "awaiting_payment",
      });
      setRecord(rec);
      setStep(2);
      setEmailStatus("ready");
    } catch {
      setError("Something went wrong saving your agreement. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <StepIndicator steps={STEPS} current={step} />
      {step === 0 && <ClientDetailsStep form={form} setForm={setForm} />}
      {step === 1 && <AgreementReviewStep terms={terms} signature={signature} setSignature={setSignature} agreed={agreed} setAgreed={setAgreed} />}
      {step === 2 && <PaymentStep />}
      {step === 3 && <AgreementDone record={record} terms={terms} emailStatus={emailStatus} />}
      {error && <p className="text-sm text-destructive">{error}</p>}
      {step < 3 && (
        <div className="flex items-center justify-between gap-3 pt-2">
          {step === 1 ? <PillLink onClick={() => { setError(""); setStep(0); }} disabled={busy}><ArrowLeft className="w-4 h-4" /> Back</PillLink> : <span />}
          {step === 0 && <PillLink variant="solid" onClick={toAgreement}>Review Agreement <ArrowRight className="w-4 h-4" /></PillLink>}
          {step === 1 && (
            <PillLink variant="solid" onClick={sign} disabled={busy || !terms}>
              {busy && <Loader2 className="w-4 h-4 animate-spin" />} Sign Agreement
            </PillLink>
          )}
          {step === 2 && <PillLink variant="solid" onClick={() => setStep(3)}>Continue <ArrowRight className="w-4 h-4" /></PillLink>}
        </div>
      )}
    </div>
  );
}