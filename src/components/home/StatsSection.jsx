import Reveal from "@/components/site/Reveal";

export const STATS = [["19+", "Years in hospitality"], ["80", "Countries cooked for"], ["2", "Food Network shows"]];
export const RECOGNITION = ["Le Cordon Bleu", "Food Network", "Compass Group", "UC Berkeley", "Lucasfilm", "Mills College at Northeastern University", "Antonin Carême Medal Recipient"];

export default function StatsSection() {
  return (
    <section className="bg-background navy-section py-20 md:py-24 border-b border-border">
      <Reveal className="max-w-5xl mx-auto px-5 md:px-8 text-center">
        <h2 className="text-3xl md:text-5xl leading-tight">Classical Technique, Cooked With a Mother's Heart</h2>
        <p className="mt-5 text-sm text-muted-foreground leading-7 max-w-2xl mx-auto">
          I shop the Bay Area's best markets, cook in your kitchen, serve at your table and leave it spotless, so you can
          simply enjoy the people around you.
        </p>
        <div className="mt-12 grid grid-cols-3 divide-x divide-border">
          {STATS.map(([n, l]) => (
            <div key={l} className="px-3">
              <p className="font-heading text-4xl md:text-6xl">{n}</p>
              <p className="text-xs text-muted-foreground mt-2">{l}</p>
            </div>
          ))}
        </div>
        <h3 className="text-xl mt-14">Recognition</h3>
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          {RECOGNITION.map((r) => <span key={r} className="rounded-full border border-border bg-background px-4 py-1.5 text-xs text-muted-foreground">{r}</span>)}
        </div>
      </Reveal>
    </section>
  );
}