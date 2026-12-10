import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { V2_NAV } from "@/lib/v2nav";
import V2MenuSocial from "@/components/v2/V2MenuSocial";
import V2MenuShare from "@/components/v2/V2MenuShare";
import { Image } from "@/components/ui/image";

import { IMAGES } from "@/lib/images";

const MENU_BG = IMAGES.menuKitchen;

export default function V2Menu({ open }) {
  const { pathname } = useLocation();
  const [shareOpen, setShareOpen] = useState(false);
  // bumped on every share close so the links replay their entrance stagger
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!open) setShareOpen(false);
  }, [open]);

  const handleShare = (next) => {
    setShareOpen(next);
    if (!next) setCycle((c) => c + 1);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid grid-cols-1 lg:grid-cols-2 bg-primary text-primary-foreground"
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{
            scale: 1.22,
            borderRadius: 600,
            opacity: 0,
            filter: "blur(14px)",
            transition: { duration: 0.66, ease: [0.4, 0, 0.2, 1] },
          }}
          transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "100% 0%" }}
        >
          <div className="relative isolate flex flex-col overflow-hidden p-4 lg:p-6">
            <div aria-hidden="true" className="absolute inset-0 -z-20 lg:hidden">
              <Image fittingType="fill" photoGrade={false} src={MENU_BG} alt="" className="h-full w-full object-[60%_40%]" />
              <div className="absolute inset-0 bg-primary/15" />
            </div>
            <div className="h-16 lg:h-20" />
            <nav className="flex flex-1 flex-col justify-end px-2 lg:px-10 pb-6 lg:pb-8">
              <motion.div
                animate={
                  shareOpen
                    ? { opacity: 0, scale: 0.985, filter: "blur(9px)" }
                    : { opacity: 1, scale: 1, filter: "blur(0px)" }
                }
                transition={shareOpen ? { duration: 0.5, ease: [0.45, 0.05, 0.35, 1] } : { duration: 0 }}
                style={{ transformOrigin: "50% 100%", pointerEvents: shareOpen ? "none" : "auto" }}
              >
                <div key={cycle}>
                  {V2_NAV.map((item, i) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -40, transition: { duration: 0.28, ease: [0.55, 0, 0.75, 0], delay: i * 0.04 } }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.06 }}
                    >
                      <Link to={item.to} className={`group flex items-center gap-4 lg:gap-6 font-body font-bold uppercase leading-[1.05] tracking-tight text-[12vw] tab:text-[8vw] lg:text-[min(4.5vw,9vh)] transition-colors hover:text-white ${pathname === item.to ? "text-white" : ""}`}>
                        <item.icon className="h-[0.55em] w-[0.55em] shrink-0 opacity-60 transition-opacity group-hover:opacity-100" strokeWidth={2.25} />
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}>
                    <V2MenuSocial className="hidden lg:flex mt-8" />
                  </motion.div>
                </div>
              </motion.div>
            </nav>
            <V2MenuShare className="lg:hidden px-2 pb-4" open={shareOpen} onOpenChange={handleShare} />
            <Link to="/" className="hidden lg:inline-flex self-start items-center gap-2 px-10 pb-6 text-xs font-bold uppercase tracking-[0.3em] text-primary-foreground/60 hover:text-white">
              Original site <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative hidden lg:flex lg:items-center lg:justify-center overflow-hidden">
            <Image fittingType="fit" photoGrade={false} src={MENU_BG} alt="Chef Abbie in the kitchen" className="h-full w-full" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}