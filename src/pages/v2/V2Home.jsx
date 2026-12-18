import { useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import LoadingOverlay from "@/components/home/LoadingOverlay";
import EditorialHero from "@/components/home/EditorialHero";
import CredentialsStrip from "@/components/home/CredentialsStrip";
import CutoutPortrait from "@/components/home/CutoutPortrait";
import { rise } from "@/components/home/MosaicTile";

export default function V2Home() {
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, [ready]);

  return (
    <>
      <LoadingOverlay onReveal={() => setReady(true)} />
      {ready && (
        <div className="flex h-[100dvh] max-h-[100dvh] flex-col overflow-hidden">
          <EditorialHero v2 />
          <div className="relative z-10 shrink-0 bg-background">
            <motion.div
              {...rise(0.3)}
              className="pointer-events-none absolute bottom-full z-10 flex w-[min(80vw,360px)] max-w-none items-end justify-center left-1/2 -translate-x-1/2 tab:z-20 tab:left-auto tab:right-2 tab:w-[min(60vw,620px)] tab:translate-x-0 tab:justify-end md:right-4 md:w-[min(58vw,680px)] lg:right-[4%] lg:w-[min(54vw,780px)] xl:w-[min(50vw,880px)]"
            >
              <CutoutPortrait className="block h-auto w-full max-h-[min(46vh,calc(100dvh-11.5rem),400px)] object-contain object-bottom tab:max-h-[min(85vh,calc(100dvh-4.5rem),960px)]" />
            </motion.div>
            <CredentialsStrip integrated />
          </div>
        </div>
      )}
    </>
  );
}