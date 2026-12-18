import { Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import BookChefButton from "@/components/booking/BookChefButton";

export default function ServiceCard({ service, index }) {
  return (
    <Reveal delay={(index % 2) * 0.12} className="h-full">
      <div className="flex flex-col h-full bg-card border border-border rounded-2xl overflow-hidden shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
        <div className="photo-rustic-bg overflow-hidden">
          <Image fittingType="fill" src={service.image} alt={service.title} className="w-full aspect-[3/2]" />
        </div>
        <div className="flex flex-col flex-1 p-6 md:p-8">
        <div className="flex items-center gap-4">
          <span className="w-12 h-12 shrink-0 rounded-full bg-background border border-border flex items-center justify-center transition-transform duration-500 hover:rotate-[20deg] hover:scale-110">
            <service.icon className="w-5 h-5" />
          </span>
          <h3 className="text-2xl md:text-3xl">{service.title}</h3>
        </div>
        <p className="text-sm text-muted-foreground mt-3 leading-7">{service.blurb}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
          {service.details.map((d) => (
            <li key={d} className="flex gap-2"><Check className="w-4 h-4 mt-1 shrink-0 text-foreground" />{d}</li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <div className="pt-5 border-t border-border grid grid-cols-2 gap-4">
            <div><p className="font-heading text-base">Ideal for</p><p className="text-xs text-muted-foreground">{service.tagline}</p></div>
            <div><p className="font-heading text-base">Where</p><p className="text-xs text-muted-foreground">{service.where || "Your home, Bay Area"}</p></div>
          </div>
          <BookChefButton className="w-full mt-6">Book Chef</BookChefButton>
        </div>
        </div>
      </div>
    </Reveal>
  );
}