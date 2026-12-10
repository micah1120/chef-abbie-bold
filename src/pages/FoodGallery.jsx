import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import PageHeader from "@/components/site/PageHeader";
import CtaBand from "@/components/home/CtaBand";
import { IMAGES } from "@/lib/images";

const PHOTOS = [
  { src: IMAGES.charcuterieSpread, alt: "Charcuterie grazing board" },
  { src: IMAGES.platedScallops, alt: "Seared scallops" },
  { src: IMAGES.platedLamb, alt: "Rack of lamb" },
  { src: IMAGES.coqAuVin, alt: "Coq au vin" },
  { src: IMAGES.lemonTart, alt: "Lemon tart" },
  { src: IMAGES.canapes, alt: "Passed canapés" },
  { src: IMAGES.soleMeuniere, alt: "Sole meunière" },
  { src: IMAGES.charcuterieRound, alt: "Round charcuterie board" },
  { src: IMAGES.frenchPlate, alt: "Classic French plate" },
  { src: IMAGES.privateChefTable, alt: "Private chef dinner table" },
  { src: IMAGES.farmTable, alt: "Farmhouse table setting" },
  { src: IMAGES.familyBread, alt: "Fresh baked bread" },
];

export default function FoodGallery() {
  return (
    <>
      <PageHeader title="Food Gallery" subtitle="Boards, plates and table moments from dinners and events across the Bay Area." />
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-24 md:pb-32 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {PHOTOS.map((p, i) => (
          <Reveal key={p.alt} delay={(i % 3) * 0.08} className="photo-rustic-bg group overflow-hidden bg-sky aspect-square">
            <Image src={p.src} alt={p.alt} className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]" />
          </Reveal>
        ))}
      </section>
      <CtaBand />
    </>
  );
}