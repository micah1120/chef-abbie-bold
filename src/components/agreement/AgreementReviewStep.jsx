import { Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import SignaturePad from "./SignaturePad";
import WorkOrderSheet from "./WorkOrderSheet";

export default function AgreementReviewStep({ terms, workOrder, setSignature, agreed, setAgreed }) {
  if (!terms) return <div className="py-16 flex justify-center"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>;
  return (
    <div className="space-y-6">
      <div className="border border-border rounded-lg p-5 md:p-7 max-h-[50vh] overflow-y-auto bg-cream/50">
        <h3 className="text-2xl md:text-3xl leading-tight">{terms.title}</h3>
        <p className="text-sm leading-7 mt-3">{terms.intro}</p>
        {terms.sections.map((s) => (
          <div key={s.heading} className="mt-5">
            <p className="font-heading text-lg">{s.heading}</p>
            <p className="text-sm text-muted-foreground leading-7 mt-1">{s.body}</p>
          </div>
        ))}
      </div>
      <WorkOrderSheet order={workOrder} />
      <SignaturePad onChange={setSignature} />
      <label className="flex items-start gap-3 text-sm cursor-pointer">
        <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(!!v)} className="mt-1" />
        <span>I have read and agree to this service agreement, and the signature drawn above is my electronic signature.</span>
      </label>
    </div>
  );
}