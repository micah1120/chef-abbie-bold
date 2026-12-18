import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import BookChefButton from "@/components/booking/BookChefButton";
import GhostTitle, { ghostTitleDelay } from "@/components/site/GhostTitle";
import V2ShareFab from "@/components/v2/V2ShareFab";

const CREDS = ["Le Cordon Bleu", "Food Network", "Carême Medal"];
const up = (d) => ({ initial: { opacity: 0, y: 50 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] } });

export default function V2HomePanel() {
  return (
    <div className="relative isolate col-start-1 row-start-1 lg:col-start-2 flex flex-col justify-end lg:justify-between overflow-hidden lg:bg-primary px-6 lg:px-12 xl:px-16 pt-6 lg:pt-28 pb-11 lg:pb-10 text-primary-foreground">
      <div aria-hidden="true" />
      <div>
        <h1 className="font-body font-bold uppercase leading-[0.84] tracking-tight text-[19vw] lg:text-[9.5vw]">
          <GhostTitle text="Chef" className="block" />
          <span className="block">
            <GhostTitle text="Abbie" start={ghostTitleDelay("Chef")} />
            <GhostTitle text="." start={ghostTitleDelay("Abbie", ghostTitleDelay("Chef"))} className="text-white" />
          </span>
        </h1>
        <motion.p {...up(0.4)} className="font-hand mt-3 text-3xl font-semibold lg:mt-6 lg:text-5xl">
          Dinner, made personal.
        </motion.p>
        <motion.div {...up(0.5)} className="mt-5 lg:mt-8 flex flex-wrap gap-3">
          <BookChefButton variant="solid" dialogClassName="v2-navy-scope" className="!rounded-none !bg-primary-foreground !px-7 lg:!px-9 !py-3 lg:!py-4 !font-bold uppercase tracking-[0.2em] !text-primary hover:!bg-primary hover:!text-primary-foreground" />
          <div className="flex items-center gap-3">
            <Link to="/about" className="inline-flex items-center border-2 border-primary-foreground px-7 lg:px-9 py-3 lg:py-4 text-sm font-bold uppercase tracking-[0.2em] transition-colors hover:bg-primary-foreground hover:text-primary">
              Meet Abbie
            </Link>
            <V2ShareFab />
          </div>
        </motion.div>
      </div>
      <div className="lg:mt-8">
        <motion.p {...up(0.55)} className="font-label mb-4 hidden text-white lg:block">
          Private Chef · San Francisco Bay Area
        </motion.p>
        <motion.ul {...up(0.6)} className="hidden lg:flex flex-wrap gap-x-8 gap-y-2 border-t-2 border-primary-foreground/20 pt-5 text-xs font-bold uppercase tracking-[0.3em] text-primary-foreground/70">
          {CREDS.map((c) => <li key={c}>{c}</li>)}
        </motion.ul>
      </div>
    </div>
  );
}