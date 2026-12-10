import { Clock, Tag } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import PillLink from "@/components/site/PillLink";

export default function RecipeCard({ recipe, index, onOpen }) {
  return (
    <Reveal delay={(index % 2) * 0.12}>
      <article>
        <button onClick={onOpen} className="group block w-full overflow-hidden" aria-label={`Open ${recipe.title}`}>
          <Image fittingType="fill" src={recipe.image} alt={recipe.title} className="w-full aspect-[4/3] transition-transform duration-700 group-hover:scale-105" />
        </button>
        <div className="mt-5 flex gap-5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{recipe.time}</span>
          <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5" />{recipe.category}</span>
        </div>
        <h3 className="text-2xl md:text-3xl mt-3 leading-snug">{recipe.title}</h3>
        <p className="text-sm text-muted-foreground mt-3 leading-7">{recipe.intro}</p>
        <PillLink onClick={onOpen} className="mt-6 px-6 py-2 text-xs">Read Recipe</PillLink>
      </article>
    </Reveal>
  );
}