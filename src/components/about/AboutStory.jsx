import FramedPhoto from "@/components/about/FramedPhoto";
import Reveal from "@/components/site/Reveal";
import { IMAGES } from "@/lib/images";

export default function AboutStory() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8 pt-10 md:pt-0 pb-6 md:pb-8">
      <div className="grid md:grid-cols-2 gap-14 md:gap-16 lg:gap-20 md:items-start">
        <Reveal>
          <FramedPhoto alt="Chef Abbie by the kitchen window" imageClassName="brightness-[1.18]" />
        </Reveal>
        <div>
        <Reveal className="text-center md:text-left">
          <h1 className="md:hidden text-4xl leading-tight">About Chef Abbie</h1>
          <p className="md:hidden mt-4 text-sm text-muted-foreground leading-7">Nineteen Years in Kitchens, So Every Menu Is Cooked With Care</p>
          <h2 className="hidden md:block text-3xl md:text-4xl lg:text-5xl leading-tight">Nineteen Years in Kitchens, So Every Menu Is Cooked With Care</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 text-sm text-muted-foreground leading-7 space-y-4">
          <p>
            Food is my language. I grew up in the Philippines, where centuries of travelers left their flavors on seven
            thousand islands, and I arrived in the United States at nineteen hungry to learn every cuisine on earth. Le
            Cordon Bleu gave me classical French technique; years in large, award-winning kitchens gave me discipline.
          </p>
          <p>
            As Executive Chef at Mills College at Northeastern University in Oakland, I cook for a diverse campus
            community, from Nigerian goat stew to Filipino champorado to a proper French quiche. I bring that same
            curiosity and rigor into your home, building every menu around you and the best of the Bay Area's markets.
          </p>
        </Reveal>
        </div>
      </div>
    </section>
  );
}