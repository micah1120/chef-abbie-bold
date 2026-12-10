import Reveal from "@/components/site/Reveal";
import { STATS, RECOGNITION } from "@/components/home/StatsSection";

export default function V2Stats() {
  return (
    <section className="relative isolate px-5 py-8 lg:px-10 lg:py-12">
      <Reveal className="mx-auto max-w-[1400px]">
          <h2 className="max-w-4xl font-body text-3xl font-bold uppercase leading-[0.95] tracking-tight text-primary lg:text-5xl">
            Classical Technique, Cooked With a Mother's Heart
          </h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            I shop the Bay Area's best markets, cook in your kitchen, serve at your table and leave it spotless, so you can
            simply enjoy the people around you.
          </p>
          <div className="mt-7 grid grid-cols-3 border-y border-primary/20">
            {STATS.map(([n, l], i) => (
              <div key={l} className={`py-8 ${i ? "border-l border-primary/20 pl-4 lg:pl-8" : ""}`}>
                <p className="font-body text-6xl font-bold leading-none tracking-tighter text-primary lg:text-[9vw]">{n}</p>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-primary lg:text-sm">{l}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            {RECOGNITION.map((r) => (
              <span
                key={r}
                className="border border-primary/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-primary lg:text-sm"
              >
                {r}
              </span>
            ))}
          </div>
      </Reveal>
    </section>
  );
}