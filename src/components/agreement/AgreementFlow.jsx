import { useState } from "react";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { postForm } from "@/lib/formsApi";
import { getTerms } from "@/lib/agreementTerms";
import { buildWorkOrder } from "@/lib/workOrder";
import StepIndicator from "@/components/booking/StepIndicator";
import PillLink from "@/components/site/PillLink";
import ClientDetailsStep from "./ClientDetailsStep";
import AgreementReviewStep from "./AgreementReviewStep";
import AgreementDone from "./AgreementDone";

const STEPS = ["Details", "Agreement", "Work order"];
const EMPTY = { service: "", menu_style: "", client_name: "", email: "", phone: "", event_date: "", guest_count: "", location: "", notes: "" };

export default function AgreementFlow() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const [terms, setTerms] = useState(null);
  const [signature, setSignature] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [record, setRecord] = useState(null);
  const [emailStatus, setEmailStatus] = useState("failed");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const workOrder = buildWorkOrder({
    ...form,
    guest_count: Number(form.guest_count),
    signature_name: form.client_name,
  });

  const toAgreement = async () => {
    if (!form.service) return setError("Please choose a service.");
    if (form.service === "catering" && !form.menu_style) return setError("Please choose a catering menu.");
    if (!form.guest_count || Number(form.guest_count) < 1) return setError("Please enter the number of guests.");
    if (!form.client_name.trim() || !/\S+@\S+\.\S+/.test(form.email)) return setError("Please enter your name and a valid email.");
    if (!workOrder) return setError("Please complete the details so the work order can be priced.");
    setError("");
    setTerms(getTerms(form.service));
    setStep(1);
  };

  const sign = async () => {
    if (!signature.startsWith("data:image/png") || !agreed) return setError("Draw your signature in the box and agree to the terms.");
    setError("");
    setBusy(true);
    try {
      const data = await postForm("/api/submit-agreement", {
        ...form,
        client_name: form.client_name.trim(),
        email: form.email.trim(),
        guest_count: Number(form.guest_count),
        signature_data_url: signature,
      });
      setRecord({
        id: data.id,
        client_name: form.client_name.trim(),
        email: form.email.trim(),
        phone: form.phone,
        event_date: form.event_date,
        guest_count: Number(form.guest_count),
        location: form.location,
        notes: form.notes,
        signature_name: form.client_name.trim(),
        signature_data_url: signature,
        signed_at: data.signed_at,
        workOrder: data.workOrder,
      });
      setEmailStatus(data.emailed ? "sent" : "failed");
      setStep(2);
    } catch (err) {
      setError(err?.message || "Something went wrong saving your agreement. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <StepIndicator steps={STEPS} current={step} />
      {step === 0 && <ClientDetailsStep form={form} setForm={setForm} />}
      {step === 1 && (
        <AgreementReviewStep
          terms={terms}
          workOrder={workOrder}
          setSignature={setSignature}
          agreed={agreed}
          setAgreed={setAgreed}
        />
      )}
      {step === 2 && record && <AgreementDone record={record} terms={terms} emailStatus={emailStatus} />}
      {error && <p className="text-sm text-destructive">{error}</p>}
      {step < 2 && (
        <div className="flex items-center justify-between gap-3 pt-2">
          {step === 1 ? <PillLink onClick={() => { setError(""); setStep(0); }} disabled={busy}><ArrowLeft className="w-4 h-4" /> Back</PillLink> : <span />}
          {step === 0 && <PillLink variant="solid" onClick={toAgreement}>Review Agreement <ArrowRight className="w-4 h-4" /></PillLink>}
          {step === 1 && (
            <PillLink variant="solid" onClick={sign} disabled={busy || !terms}>
              {busy && <Loader2 className="w-4 h-4 animate-spin" />} Sign Agreement
            </PillLink>
          )}
        </div>
      )}
    </div>
  );
}
