import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { SERVICES } from "@/lib/services";

export default function SignatureServices() {
  return (
    <section className="navy-section max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
      <Reveal className="text-center max-w-xl mx-auto mb-12">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">What I Offer</p>
        <h2 className="mt-3 text-4xl md:text-5xl">Signature Experiences</h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.key} delay={i * 0.1}>
            <Link to="/services" className="group block">
              <div className="photo-rustic-bg overflow-hidden rounded-2xl">
                <Image src={s.image} alt={s.title} className="w-full aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <div className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">{s.tagline}</p>
                  <h3 className="mt-1 text-3xl">{s.title}</h3>
                </div>
                <ArrowRight className="w-5 h-5 mb-2 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-7">{s.blurb}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}