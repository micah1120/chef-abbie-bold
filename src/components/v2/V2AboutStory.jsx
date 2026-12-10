import FramedPhoto from "@/components/about/FramedPhoto";
import Reveal from "@/components/site/Reveal";
import { V2Highlight } from "@/components/v2/V2Highlight";
export default function V2AboutStory() {
  return (
    <section className="px-5 py-8 lg:px-10 lg:py-12">
      <div className="mx-auto grid max-w-[1400px] gap-6 lg:grid-cols-2 lg:gap-10 lg:items-start">
        <Reveal className="lg:sticky lg:top-8">
          <FramedPhoto alt="Chef Abbie by the kitchen window" imageClassName="brightness-[1.18]" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-hand text-4xl font-semibold leading-[1.05] text-primary lg:text-6xl lg:leading-[1.02]">
            <V2Highlight>Food</V2Highlight> is my language.
          </p>
          <div className="mt-5 space-y-3 text-lg lg:text-xl leading-relaxed">
            <p>
              I grew up in the Philippines, where centuries of travelers left their flavors on seven thousand islands,
              and I arrived in the United States at nineteen hungry to learn every cuisine on earth. Le Cordon Bleu gave
              me classical French technique; years in large, award-winning kitchens gave me discipline.
            </p>
            <p>
              As Executive Chef at Mills College at Northeastern University in Oakland, I cook for a diverse campus
              community, from Nigerian goat stew to Filipino champorado to a proper French quiche. I bring that same
              curiosity and rigor into your home, building every menu around you and the best of the Bay Area's markets.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}