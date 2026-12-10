import Reveal from "@/components/site/Reveal";

export const FACTS = [
  ["Training", "Le Cordon Bleu"],
  ["Experience", "19 years"],
  ["Current role", "Executive Chef, Mills College"],
  ["Television", "Chopped & Guy's Grocery Games"],
  ["Recognition", ["Culinarian of the Year", "Antonin Carême Medal recipient"]],
];

export default function AtAGlance() {
  return (
    <section className="max-w-2xl mx-auto px-5 md:px-8 py-16 md:py-20">
      <Reveal className="rounded-lg bg-background p-6 md:p-8 shadow-[0_10px_30px_-12px_rgba(34,63,103,0.2)]">
        <h3 className="text-xl mb-2">At a Glance</h3>
        <ul>
          {FACTS.map(([k, v]) => (
            <li key={k} className="flex items-baseline py-2.5 text-sm">
              <span>{k}</span>
              <span className="flex-1 mx-3 border-b border-dashed border-border" />
              <span className="text-muted-foreground text-right">
                {[].concat(v).map((line) => <span key={line} className="block">{line}</span>)}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}