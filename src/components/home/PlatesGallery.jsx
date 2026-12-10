import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { IMAGES } from "@/lib/images";

const PHOTOS = [
{ src: IMAGES.charcuterieSpread, alt: "Charcuterie grazing board", cls: "col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto" },
{ src: IMAGES.platedScallops, alt: "Plated seared scallops", cls: "aspect-square" },
{ src: IMAGES.platedLamb, alt: "Plated rack of lamb", cls: "aspect-square" },
{ src: IMAGES.charcuterieRound, alt: "Charcuterie board", cls: "aspect-square" },
{ src: IMAGES.platedBurrataAlt, alt: "Plated burrata salad", cls: "aspect-square" }];


export default function PlatesGallery() {
  return (
    <section className="navy-section max-w-7xl mx-auto px-5 md:px-8 pb-20 md:pb-28">
      <Reveal className="text-center max-w-xl mx-auto mb-12">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">From the Kitchen</p>
        <h2 className="mt-3 text-4xl md:text-5xl">Boards & Plates</h2>
      </Reveal>
      <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {PHOTOS.map((p) =>
        <div key={p.alt} className={`photo-rustic-bg overflow-hidden rounded-xl ${p.cls}`}>
            <Image src={p.src} alt={p.alt} className="w-full h-full transition-transform duration-700 hover:scale-[1.04]" />
          </div>
        )}
      </Reveal>
    </section>);

}