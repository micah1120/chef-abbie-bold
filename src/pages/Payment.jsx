import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import PaymentForm from "@/components/payment/PaymentForm";

export default function Payment() {
  return (
    <>
      <PageHeader title="Make a Payment" subtitle="Enter your details and the amount you'd like to pay toward your booking." />
      <section className="max-w-3xl mx-auto px-4 md:px-8 pb-24 md:pb-32">
        <Reveal>
          <div className="plaid-pattern rounded-lg p-2 md:p-4">
            <div className="bg-background rounded-lg p-5 md:p-10">
              <PaymentForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}