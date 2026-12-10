import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Share2, X, Link2, MoreHorizontal } from "lucide-react";
import { OPTIONS, URL_, TEXT, tile, circle } from "@/components/v2/V2MenuShare";

export default function V2ShareFab() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(URL_);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const more = () => navigator.share({ title: "Chef Abbie", text: TEXT, url: URL_ }).catch(() => {});

  return (
    <div className="relative">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-full right-0 z-40 mb-3 w-[300px] rounded-3xl border border-white/60 bg-white/40 p-4 shadow-2xl backdrop-blur-xl"
          >
            {copied && (
              <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Link copied</p>
            )}
            <div className="grid grid-cols-4 gap-x-1 gap-y-3">
              {OPTIONS.map((o) => (
                <a key={o.label} href={o.href} target="_blank" rel="noopener noreferrer" onClick={o.copyFirst ? copy : undefined} className={tile}>
                  <span className={circle}><o.icon className="h-5 w-5" /></span>{o.label}
                </a>
              ))}
              <button type="button" onClick={copy} className={tile}>
                <span className={circle}><Link2 className="h-5 w-5" /></span>Copy link
              </button>
              {navigator.share && (
                <button type="button" onClick={more} className={tile}>
                  <span className={circle}><MoreHorizontal className="h-5 w-5" /></span>More
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-label={open ? "Close share" : "Share"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary-foreground/60 bg-white/10 text-primary-foreground backdrop-blur transition-colors hover:bg-white/25"
      >
        {open ? <X className="h-5 w-5" strokeWidth={2.25} /> : <Share2 className="h-5 w-5" strokeWidth={2.25} />}
      </button>
    </div>
  );
}