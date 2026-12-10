import Reveal from "./Reveal";

export default function PageHeader({ title, subtitle }) {
  return (
    <section className="max-w-3xl mx-auto px-6 pt-16 md:pt-24 pb-14 md:pb-20 text-center">
      <Reveal>
        <h1 className="text-4xl md:text-6xl leading-tight">{title}</h1>
        {subtitle && <p className="mt-5 text-sm md:text-base text-muted-foreground leading-7 max-w-xl mx-auto">{subtitle}</p>}
      </Reveal>
    </section>
  );
}