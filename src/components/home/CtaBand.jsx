import { MapPin, UtensilsCrossed, Clock } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import BookChefButton from "@/components/booking/BookChefButton";

const INFO = [
  ["Serving", "San Francisco Bay, North Bay, East Bay", MapPin],
  ["Services", "Private Chef & Catering", UtensilsCrossed],
  ["Response", "A personal reply within two days", Clock],
];

export default function CtaBand() {
  return (
    <section className="houndstooth relative py-20 md:py-28">
      <Reveal className="max-w-5xl mx-auto px-5 md:px-8">
        <div className="bg-background/80 backdrop-blur-sm rounded-lg p-8 md:p-14 text-center">
          <h2 className="text-4xl md:text-5xl leading-tight max-w-2xl mx-auto">Reserve Your Date Before the Season Fills</h2>
          <p className="mt-4 text-sm text-muted-foreground leading-7">Share your occasion and I'll personally reply to begin composing your menu.</p>
          <BookChefButton variant="solid" className="mt-6 !bg-foreground hover:!bg-foreground/85 !px-8 !py-3 !text-[0.95rem]" />
          <div className="mt-12 pt-10 border-t border-border grid sm:grid-cols-3 gap-8">
            {INFO.map(([k, v, Icon]) => (
              <div key={k} className="group flex flex-col items-center">
                <Icon className="w-5 h-5 text-foreground transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125" />
                <p className="text-xs text-muted-foreground mt-2">{k}</p>
                <p className="font-heading text-lg mt-1 leading-snug">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}