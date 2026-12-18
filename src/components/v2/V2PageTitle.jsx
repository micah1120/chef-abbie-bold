import Reveal from "@/components/site/Reveal";
import GhostTitle from "@/components/site/GhostTitle";

export default function V2PageTitle({ kicker, title, subtitle, children }) {
  return (
    <section className="relative isolate px-5 pb-5 pt-[65px] lg:px-10 lg:pb-7">
      <div className="mx-auto max-w-[1400px]">
        {children && (
          <Reveal>
            <div className="mb-[5px] text-primary [&>*]:!mb-0">{children}</div>
          </Reveal>
        )}
        <Reveal delay={children ? 0.06 : 0}>
          <p className="font-label text-primary">{kicker}</p>
        </Reveal>
        <GhostTitle
          as="h1"
          text={title}
          className="mt-2 font-body text-[16vw] font-bold uppercase leading-[0.88] tracking-tight text-primary lg:text-[9vw]"
        />
        <Reveal delay={0.08}>
          <div className="mt-4 h-2 w-24 bg-primary" />
          {subtitle && (
            <p className="mt-3 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground lg:text-xl">
              {subtitle}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}