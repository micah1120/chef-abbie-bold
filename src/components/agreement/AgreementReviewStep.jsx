import { Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

export default function AgreementReviewStep({ terms, signature, setSignature, agreed, setAgreed }) {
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
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Sign by typing your full legal name</p>
        <input
          value={signature}
          onChange={(e) => setSignature(e.target.value)}
          placeholder="Your full name"
          className="w-full bg-transparent border-0 border-b border-border focus:border-foreground focus:outline-none py-2 font-script text-4xl placeholder:font-body placeholder:text-sm placeholder:text-muted-foreground/70"
        />
      </div>
      <label className="flex items-start gap-3 text-sm cursor-pointer">
        <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(!!v)} className="mt-1" />
        <span>I have read and agree to this service agreement, and my typed name is my electronic signature.</span>
      </label>
    </div>
  );
}