import Reveal from "@/components/site/Reveal";
import ServiceCard from "@/components/services/ServiceCard";
import HowItWorks from "@/components/services/HowItWorks";
import CtaBand from "@/components/home/CtaBand";
import { SERVICES } from "@/lib/services";

export default function Services() {
  return (
    <>
      <section className="bg-background navy-section py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Reveal className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl">Menus for Every Occasion</h2>
            <p className="mt-4 text-sm text-muted-foreground leading-7">Choose the experience that fits your gathering, and I'll take care of the rest.</p>
          </Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {SERVICES.map((s, i) => <ServiceCard key={s.key} service={s} index={i} />)}
          </div>
        </div>
      </section>
      <HowItWorks />
      <CtaBand />
    </>
  );
}