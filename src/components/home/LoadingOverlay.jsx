import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { IMAGES } from "@/lib/images";

const MARK = IMAGES.loadingMark;

export default function LoadingOverlay({ onReveal }) {
  const [visible, setVisible] = useState(true);
  const reveal = useRef(onReveal);
  reveal.current = onReveal;

  useEffect(() => {
    // 2.6s drawing + 1.5s hold, then the page mounts behind the curtain and only
    // afterwards does the curtain lift, so the reveal is never an empty layout
    let lift;
    const hold = setTimeout(() => {
      reveal.current?.();
      lift = setTimeout(() => setVisible(false), 320);
    }, 4300);
    return () => {
      clearTimeout(hold);
      clearTimeout(lift);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-overlay"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--v2-navy)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <filter id="loader-mark-tint" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.64 -2.15 -0.21 0 2.3" />
            </filter>
          </svg>
          <div className="w-[92vw] max-w-[440px] md:w-[60vw] overflow-hidden leading-[0]">
            <motion.div
              className="overflow-hidden will-change-[width]"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.6, delay: 0.2, ease: [0.35, 0.1, 0.25, 1] }}
            >
              <img
                src={MARK}
                alt="Chef Abbie"
                decoding="async"
                className="block w-[92vw] max-w-[440px] border-0 outline-none md:w-[60vw] [filter:url(#loader-mark-tint)] scale-[1.06] object-cover object-center select-none"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}