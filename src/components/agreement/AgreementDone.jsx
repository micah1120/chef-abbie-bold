import { useState } from "react";
import { CheckCircle2, Download, Printer, Mail, Loader2 } from "lucide-react";
import PillLink from "@/components/site/PillLink";
import { downloadAgreementPdf, printAgreement } from "@/lib/agreementExport";
import { downloadWorkOrderPdf, printWorkOrder } from "@/lib/workOrderExport";
import WorkOrderSheet from "./WorkOrderSheet";

export default function AgreementDone({ record, terms, emailStatus }) {
  const [downloading, setDownloading] = useState("");
  const order = record.workOrder ? { ...record.workOrder, signatureDataUrl: record.signature_data_url } : null;
  const downloadOrder = () => {
    setDownloading("order");
    downloadWorkOrderPdf(order);
    setDownloading("");
  };
  const downloadAgreement = async () => {
    setDownloading("agreement");
    await downloadAgreementPdf(record, terms).finally(() => setDownloading(""));
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <CheckCircle2 className="w-10 h-10 mx-auto text-foreground" />
        <h3 className="text-3xl md:text-4xl leading-tight mt-4">Thank you, {record.client_name.split(" ")[0]}.</h3>
        <p className="text-sm text-muted-foreground leading-7 mt-3 max-w-md mx-auto">
          Your {terms.serviceTitle.toLowerCase()} agreement is signed and saved with this work order.
        </p>
        <p className="mt-4 text-sm flex items-center justify-center gap-2">
          <Mail className="w-4 h-4" />
          {emailStatus === "sent"
            ? `A copy was emailed to ${record.email} and to Chef Abbie.`
            : "The email could not be sent. Download or print this work order."}
        </p>
      </div>
      <WorkOrderSheet order={order} signatureUrl={record.signature_data_url} />
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
        <PillLink variant="solid" onClick={downloadOrder} disabled={downloading === "order"}>
          {downloading === "order" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} Download work order
        </PillLink>
        <PillLink onClick={() => printWorkOrder(order)}><Printer className="w-4 h-4" /> Print work order</PillLink>
        <PillLink onClick={downloadAgreement} disabled={downloading === "agreement"}>
          {downloading === "agreement" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} Download agreement
        </PillLink>
        <PillLink onClick={() => printAgreement(terms, record)}><Printer className="w-4 h-4" /> Print agreement</PillLink>
      </div>
    </div>
  );
}
