import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";

export default function V2PlateCard({ plate, index, onOpen }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <button
        type="button"
        onClick={onOpen}
        className="group flex h-full w-full flex-col overflow-hidden rounded-2xl bg-background p-4 text-left shadow-[0_8px_30px_-12px_rgba(10,22,40,0.18)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_-16px_rgba(10,22,40,0.3)] lg:p-5"
      >
        <div className="photo-rustic-bg aspect-square overflow-hidden rounded-xl bg-muted">
          <Image
            src={plate.image}
            alt={plate.title}
            className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${plate.imageClassName ?? ""}`}
          />
        </div>
        <h3 className="font-hand mt-4 text-2xl font-semibold leading-snug lg:text-3xl">{plate.title}</h3>
      </button>
    </Reveal>
  );
}