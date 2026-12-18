import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { rise } from "@/components/home/MosaicTile";
import BookChefButton from "@/components/booking/BookChefButton";
import CutoutPortrait from "@/components/home/CutoutPortrait";

import { IMAGES } from "@/lib/images";

const KITCHEN = IMAGES.editorialKitchen;

export default function EditorialHero({ v2 = false }) {
  return (
    <section
      className={`navy-section relative isolate w-full overflow-hidden ${v2 ? "flex min-h-0 flex-1 flex-col" : ""}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${v2 ? "block" : "hidden tab:block"}`}
      >
        <img src={KITCHEN} alt="" className="photo-rustic h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/68 via-background/58 to-background/62" />
        {v2 && (
          <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-b from-transparent via-background/35 to-background" />
        )}
      </div>
      <div
        className={`mx-auto grid w-full max-w-7xl px-5 md:px-8 tab:grid-cols-[1.1fr_1fr] tab:gap-8 lg:gap-16 tab:items-stretch ${
          v2
            ? "h-full min-h-0 flex-1 gap-4 pt-8 pb-2 tab:gap-6 tab:py-6 lg:py-8"
            : "gap-12 pt-8 pb-16 tab:pb-0 tab:pt-16 lg:pt-32 tab:min-h-[540px]"
        }`}
      >
      <div
        className={`order-2 text-center tab:order-1 tab:self-center tab:text-left ${
          v2
            ? "flex min-h-0 flex-col justify-start pt-[max(0.5rem,6dvh)] tab:justify-center tab:pt-0"
            : "tab:pb-24"
        }`}
      >
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.1 }}
            className={v2 ? "font-label text-muted-foreground leading-relaxed" : "text-[11px] uppercase tracking-[0.3em] text-muted-foreground leading-relaxed"}
          >
            <span className="block sm:inline">Private Chef</span>
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">San Francisco Bay Area</span>
          </motion.p>
          <h1
            className={`relative mt-2 tab:mt-3 pt-[0.8em] font-body font-bold uppercase leading-none tracking-[0.02em] ${
              v2
                ? "text-[clamp(2.85rem,12vw,3.9rem)] leading-[0.9] sm:text-6xl tab:text-6xl lg:text-8xl xl:text-9xl"
                : "text-6xl tab:text-7xl lg:text-9xl text-primary"
            }`}
          >
            <motion.span
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-x-0 top-0 text-center tab:text-left ${v2 ? "text-primary" : ""}`}
            >
              Chef
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`block ${v2 ? "text-primary" : ""}`}
            >
              Abbie
            </motion.span>
          </h1>
          <motion.div {...rise(0.45)}>
            {!v2 && (
              <div className="tab:hidden relative mt-6 mx-auto w-full max-w-[320px]">
                <CutoutPortrait className="relative block w-full h-auto" />
              </div>
            )}
            <p
              className={`${v2 ? "font-hand mt-3 text-2xl font-semibold text-primary tab:mt-4 tab:text-4xl lg:text-5xl" : "mt-4 font-heading text-2xl tab:text-3xl"}`}
            >
              {v2 ? "Dinner, made personal." : <>Dinner, made <em className="italic">personal.</em></>}
            </p>
            <p
              className={`max-w-md font-light leading-relaxed mx-auto tab:mx-0 ${v2 ? "mt-3 hidden text-sm sm:block sm:text-base tab:mt-4 lg:leading-[1.75]" : "mt-6 leading-[1.8]"}`}
            >
              Le Cordon Bleu graduate, private chef and Food Network competitor, bringing intimate dinners and elegant
              catering to homes across the Bay Area.
            </p>
            <div
              className={`hidden flex-wrap gap-3 justify-center tab:flex tab:justify-start ${v2 ? "relative z-30 mt-5 tab:mt-8" : "mt-8"}`}
            >
              <BookChefButton
                variant="solid"
                dialogClassName={v2 ? "v2-navy-scope" : undefined}
                className="!bg-primary hover:!bg-primary/85"
              />
              <Link
                to={v2 ? "/food" : "/services"}
                className="inline-flex items-center rounded-full px-7 py-2.5 text-sm font-medium border border-foreground/80 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {v2 ? "View Food" : "Explore Services"}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      {!v2 && (
        <motion.div {...rise(0.3)} className="relative order-1 mx-auto hidden w-full tab:block tab:order-2">
          <div className="origin-bottom tab:absolute tab:inset-0 tab:flex tab:items-end tab:justify-end lg:-translate-x-10 lg:justify-center">
            <CutoutPortrait className="relative block h-auto w-full tab:w-[138%] tab:max-w-none tab:shrink-0 tab:origin-bottom tab:scale-[1.04] lg:h-[655px] lg:w-auto lg:max-w-none lg:scale-100" />
          </div>
        </motion.div>
      )}
      </div>
    </section>
  );
}