import Reveal from "@/components/site/Reveal";

const STEPS = [
  { title: "The Conversation", text: "Tell me about your occasion, your guests and the flavors you love." },
  { title: "The Menu", text: "I compose a seasonal menu just for you, with tastings for larger events." },
  { title: "The Evening", text: "I shop, cook, serve and clean, so you simply enjoy your guests." },
];

export default function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20 md:pb-28 pt-10 md:pt-14">
      <Reveal className="grid md:grid-cols-2 gap-6 items-end mb-12">
        <h2 className="text-3xl md:text-5xl">How We Begin</h2>
        <p className="text-sm text-muted-foreground leading-7 md:text-right md:max-w-xs md:ml-auto">Three simple steps from your first note to the final course.</p>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-10">
        {STEPS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12} className="border-t border-border pt-6">
            <p className="font-heading text-5xl text-muted-foreground/40">0{i + 1}</p>
            <h3 className="text-2xl mt-4">{s.title}</h3>
            <p className="text-sm text-muted-foreground mt-3 leading-7">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}