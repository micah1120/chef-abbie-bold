import V2PageTitle from "@/components/v2/V2PageTitle";
import V2Cta from "@/components/v2/V2Cta";
import Reveal from "@/components/site/Reveal";
import FilmCameraIcon from "@/components/site/FilmCameraIcon";
import PressItem from "@/components/home/PressItem";
import { PRESS } from "@/components/home/PressSection";

export default function V2Media() {
  return (
    <>
      <V2PageTitle kicker="Media" title="Screen & Print">
        <FilmCameraIcon className="h-9 w-9 lg:h-12 lg:w-12" />
      </V2PageTitle>
      <section className="px-5 py-8 lg:px-10 lg:py-12">
        <div className="mx-auto grid max-w-[1400px] auto-rows-fr gap-6 lg:grid-cols-3">
          {PRESS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08} className="h-full">
              <PressItem p={p} contain={i < 2} />
            </Reveal>
          ))}
        </div>
      </section>
      <V2Cta />
    </>
  );
}