import Reveal from "@/components/site/Reveal";
import { STEPS } from "@/components/about/AboutJourney";
import { FACTS } from "@/components/about/AtAGlance";

export default function V2Journey() {
  return (
    <section className="bg-primary px-5 py-8 text-primary-foreground lg:px-10 lg:py-12">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <Reveal>
          <h2 className="font-body text-3xl lg:text-4xl font-bold uppercase tracking-tight">At a Glance</h2>
          <ul className="mt-6">
            {FACTS.map(([k, v]) => (
              <li key={k} className="border-b-2 border-primary-foreground/15 py-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">{k}</p>
                {[].concat(v).map((line) => (
                  <p key={line} className="mt-1 text-lg">
                    {line}
                  </p>
                ))}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-body text-3xl lg:text-4xl font-bold uppercase tracking-tight">Abbie's Journey</h2>
          <p className="mt-2 text-primary-foreground/70">Two decades of cooking with heart, craft and curiosity.</p>
          <ol className="mt-8">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[auto_1fr] gap-5 lg:gap-8 border-t-2 border-primary-foreground/15 py-6">
                <span className="font-body text-5xl lg:text-7xl font-bold leading-none text-primary">0{i + 1}</span>
                <div>
                  <h3 className="font-body text-xl font-bold uppercase lg:text-2xl">{title}</h3>
                  <p className="mt-2 leading-relaxed text-primary-foreground/80">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}