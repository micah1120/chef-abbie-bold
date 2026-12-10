import { Image } from "@/components/ui/image";
import { Video, Newspaper, Trophy, ArrowUpRight } from "lucide-react";

export default function PressItem({ p, contain }) {
  const Tag = p.href ? "a" : "div";
  const Icon = p.note === "Award" ? Trophy : p.outlet === "Food Network" ? Video : Newspaper;
  return (
    <Tag {...(p.href ? { href: p.href, target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex flex-col h-full overflow-hidden rounded-2xl bg-background border border-border/60 shadow-[0_8px_30px_-12px_rgba(10,22,40,0.18)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_-16px_rgba(10,22,40,0.3)]">
      <div className="aspect-[16/10] overflow-hidden bg-secondary">
        <Image fittingType="fill" src={p.img} alt={p.title} className="w-full h-full transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary-foreground">
            <Icon className="h-3.5 w-3.5 text-primary-foreground" strokeWidth={2} />
            {p.note}
          </span>
          <span className="text-xs text-muted-foreground font-medium truncate">{p.outlet}</span>
        </div>
        <h3 className="font-hand mt-4 flex items-start justify-between gap-2 text-2xl font-semibold leading-snug">
          {p.title}{p.href && <ArrowUpRight className="w-5 h-5 mt-0.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
        </h3>
        <p className="text-sm text-muted-foreground mt-2 leading-6">{p.text}</p>
      </div>
    </Tag>
  );
}