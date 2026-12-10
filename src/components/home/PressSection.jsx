import Reveal from "@/components/site/Reveal";
import FilmCameraIcon from "@/components/site/FilmCameraIcon";
import PressItem from "@/components/home/PressItem";
import { IMAGES } from "@/lib/images";

export const PRESS = [
  { title: "Guy's Grocery Games", outlet: "Food Network", note: "Multi-winner", text: "Fast hands and big flavors in Flavortown's famous aisles.", img: IMAGES.pressGGG, href: "https://www.foodnetwork.com/shows/guys-grocery-games" },
  { title: "Chopped", outlet: "Food Network", note: "Contestant", text: "Competing in the Julia Child's Kitchen episode.", img: IMAGES.pressChopped, href: "https://www.foodnetwork.com/shows/chopped/episodes/julia-childs-kitchen-part-2" },
  { title: "Cooking for 80 Countries", outlet: "Berkeleyside", note: "Feature", text: "A look inside the International House kitchen at UC Berkeley.", img: IMAGES.pressBerkeleyside, href: "https://www.berkeleyside.org/2024/05/01/uc-berkeley-international-house-chef-abigail-serbins" },
  { title: "Promoting Healthy Eating", outlet: "Authority Magazine", note: "Interview", text: "On nourishing students and families with real food.", img: IMAGES.pressMedium, href: "https://medium.com/authority-magazine/how-chef-abigail-serbins-of-international-house-is-helping-to-promote-healthy-eating-9693400d59f5" },
  { title: "Celebrating African Cuisines", outlet: "The Daily Californian", note: "Feature", text: "Black History Month dinners at International House.", img: IMAGES.pressDailyCal, href: "https://www.dailycal.org/news/campus/i-house-celebrates-african-cuisines-with-dinners-for-black-history-month/article_97fccb0e-ee7a-11ef-8ac1-833693b86608.html" },
  { title: "Culinarian of the Year", outlet: "Compass Group", note: "Award", text: "Honored for leadership and creativity in the kitchen.", img: IMAGES.pressCompass },
];

export default function PressSection() {
  return (
    <section className="bg-background navy-section py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 self-start">
          <FilmCameraIcon className="w-10 h-10 mb-4 text-foreground" />
          <h2 className="text-3xl md:text-5xl">As Seen On Screen & in Print</h2>
          <p className="mt-4 text-sm text-muted-foreground leading-7">Television appearances, features and honors from across the Bay Area and beyond.</p>
        </Reveal>
        <div className="grid md:grid-cols-2 auto-rows-fr gap-5">
          {PRESS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1} className="h-full">
              <PressItem p={p} contain={i < 2} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}