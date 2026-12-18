import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { inquiryForm } from "@/lib/agreementInvite";
import { postForm } from "@/lib/formsApi";
import { SERVICE_KEYS, getTerms } from "@/lib/agreementTerms";
import { buildWorkOrder } from "@/lib/workOrder";
import StepIndicator from "@/components/booking/StepIndicator";
import PillLink from "@/components/site/PillLink";
import ClientDetailsStep from "./ClientDetailsStep";
import AgreementReviewStep from "./AgreementReviewStep";
import AgreementDone from "./AgreementDone";

const STEPS = ["Details", "Agreement", "Work order"];
const EMPTY = { service: "", menu_style: "", client_name: "", email: "", phone: "", event_date: "", event_time: "", guest_count: "", location: "", notes: "", booking_id: "" };
const BOOKING_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function fromInvite(params) {
  const service = params.get("service") || "";
  return {
    ...EMPTY,
    service: SERVICE_KEYS.includes(service) ? service : "",
    client_name: params.get("name") || "",
    email: params.get("email") || "",
    phone: params.get("phone") || "",
    event_date: params.get("date") || "",
    notes: params.get("notes") || "",
  };
}

function clockTime(value) {
  const match = String(value || "").match(/^(\d{2}):(\d{2})/);
  if (!match) return "";
  const hour = Number(match[1]);
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${hour % 12 || 12}:${match[2]} ${suffix}`;
}

function errorText(error, fallback) {
  if (typeof error === "string" && error.trim()) return error;
  if (typeof error?.message === "string" && error.message.trim() && error.message !== "[object Object]") return error.message;
  return fallback;
}

export default function AgreementFlow() {
  const [params] = useSearchParams();
  const bookingId = params.get("booking") || "";
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(() => fromInvite(params));
  const [loadingInquiry, setLoadingInquiry] = useState(() => BOOKING_ID.test(bookingId));
  const [fromInquiry, setFromInquiry] = useState(false);
  const [terms, setTerms] = useState(null);
  const [signature, setSignature] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [record, setRecord] = useState(null);
  const [emailStatus, setEmailStatus] = useState("failed");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!BOOKING_ID.test(bookingId)) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch(`/api/agreement-invite?booking=${encodeURIComponent(bookingId)}`, {
          headers: { Accept: "application/json" },
        });
        const type = response.headers.get("content-type") || "";
        const data = type.includes("application/json") ? await response.json().catch(() => null) : null;
        if (cancelled) return;
        if (!response.ok || !data?.ok) {
          setError(errorText(data?.error, "That inquiry could not be loaded. You can still enter the details below."));
          return;
        }
        setForm((current) => ({ ...current, ...inquiryForm(data.inquiry), menu_style: current.menu_style }));
        setFromInquiry(true);
        setError("");
      } catch {
        if (!cancelled) setError("That inquiry could not be loaded. You can still enter the details below.");
      } finally {
        if (!cancelled) setLoadingInquiry(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [bookingId]);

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
        booking_id: form.booking_id,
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
      {step === 0 && fromInquiry ? (
        <p className="text-sm text-muted-foreground">
          These details are from your inquiry{clockTime(form.event_time) ? `, requested for ${clockTime(form.event_time)}` : ""}. Change anything that needs updating, then review the agreement.
        </p>
      ) : null}
      {step === 0 && loadingInquiry ? <p className="text-sm">Loading your inquiry…</p> : null}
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
          {step === 0 && <PillLink variant="solid" onClick={toAgreement} disabled={loadingInquiry}>Review Agreement <ArrowRight className="w-4 h-4" /></PillLink>}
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
