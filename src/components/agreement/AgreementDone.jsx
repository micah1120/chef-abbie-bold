import { useState } from "react";
import { CheckCircle2, Download, Printer, Mail, Loader2 } from "lucide-react";
import PillLink from "@/components/site/PillLink";
import { downloadAgreementPdf, printAgreement } from "@/lib/agreementExport";

export default function AgreementDone({ record, terms, emailStatus }) {
  const [downloading, setDownloading] = useState(false);
  const download = async () => {
    setDownloading(true);
    await downloadAgreementPdf(record, terms).finally(() => setDownloading(false));
  };

  return (
    <div className="text-center py-4">
      <CheckCircle2 className="w-10 h-10 mx-auto text-foreground" />
      <h3 className="text-3xl md:text-4xl leading-tight mt-4">Thank you, {record.client_name.split(" ")[0]}.</h3>
      <p className="text-sm text-muted-foreground leading-7 mt-3 max-w-md mx-auto">
        Your {terms.serviceTitle.toLowerCase()} agreement is signed. Chef Abbie will follow up with your invoice and next steps.
      </p>
      <p className="mt-5 text-sm flex items-center justify-center gap-2">
        {emailStatus === "ready" && <><Mail className="w-4 h-4" /> Download or print a copy for {record.email}</>}
        {emailStatus === "failed" && <span className="text-muted-foreground">Please download your copy below.</span>}
      </p>
      <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
        <PillLink variant="solid" onClick={download} disabled={downloading}>
          {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} Download PDF
        </PillLink>
        <PillLink onClick={() => printAgreement(terms, record)}><Printer className="w-4 h-4" /> Print</PillLink>
      </div>
    </div>
  );
}