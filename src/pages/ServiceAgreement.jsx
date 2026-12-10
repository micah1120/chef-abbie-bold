import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import AgreementFlow from "@/components/agreement/AgreementFlow";

export default function ServiceAgreement() {
  return (
    <>
      <PageHeader title="Service Agreement" subtitle="Share your details, then review and sign your service agreement with Chef Abbie." />
      <section className="max-w-3xl mx-auto px-4 md:px-8 pb-24 md:pb-32">
        <Reveal>
          <div className="plaid-pattern rounded-lg p-2 md:p-4">
            <div className="bg-background rounded-lg p-5 md:p-10">
              <AgreementFlow />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}