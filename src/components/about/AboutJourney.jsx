import Reveal from "@/components/site/Reveal";

export const STEPS = [
  ["The Philippines", "Grew up among seven thousand islands whose flavors were shaped by centuries of travelers."],
  ["Le Cordon Bleu", "Relocated to the US at nineteen and trained in classical French technique at the California Culinary Academy."],
  ["Food Network", "Competed on Chopped's Julia Child's Kitchen episode and became a multi-winner on Guy's Grocery Games."],
  ["Mills College at Northeastern University", "Executive Chef on the Oakland campus, cooking for a diverse community of students, and named Compass Group Culinarian of the Year."],
];

export default function AboutJourney() {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 pt-4 md:pt-6 pb-20 md:pb-28">
      <Reveal className="text-center">
        <h2 className="text-3xl md:text-5xl">Abbie's Journey</h2>
        <p className="mt-4 text-sm text-muted-foreground leading-7">Two decades of cooking with heart, craft and curiosity.</p>
      </Reveal>
      <Reveal delay={0.15}>
        <ol className="mt-12 grid md:grid-cols-2 gap-x-16 gap-y-8">
          {STEPS.map(([title, text]) => (
            <li key={title} className="pb-6 border-b border-border">
              <h3 className="text-lg">{title}</h3>
              <p className="text-sm text-muted-foreground mt-1 leading-7">{text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}