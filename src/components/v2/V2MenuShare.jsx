import { useState } from "react";
// controlled by V2Menu so the nav links can move out of the way
import { AnimatePresence, motion } from "framer-motion";
import { Share2, X, MessageSquare, Mail, Facebook, Instagram, Linkedin, MessageCircle, Link2, MoreHorizontal } from "lucide-react";

export const URL_ = typeof window === "undefined" ? "https://chefabbie.com" : window.location.origin;
export const TEXT = "Chef Abbie, private chef in the San Francisco Bay Area";
const u = encodeURIComponent(URL_);
const t = encodeURIComponent(TEXT);

export const OPTIONS = [
  { label: "Text", icon: MessageSquare, href: `sms:?&body=${t}%20${u}` },
  { label: "Email", icon: Mail, href: `mailto:?subject=${encodeURIComponent("Chef Abbie")}&body=${t}%20${u}` },
  { label: "WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=${t}%20${u}` },
  { label: "Facebook", icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/", copyFirst: true },
  { label: "LinkedIn", icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
];

export const tile = "flex flex-col items-center gap-2 text-[11px] font-medium text-primary";
export const circle = "flex h-12 w-12 items-center justify-center rounded-full bg-white/50 text-primary backdrop-blur transition-transform active:scale-90";

export default function V2MenuShare({ className = "", open, onOpenChange }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(URL_);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const more = () => navigator.share({ title: "Chef Abbie", text: TEXT, url: URL_ }).catch(() => {});

  return (
    <div className={`relative ${className}`}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 14, scale: 0.98, filter: "blur(8px)" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], exit: { duration: 0.32, ease: [0.4, 0, 0.6, 1] } }}
            className="absolute bottom-full left-2 right-2 mb-4 rounded-3xl border border-white/60 bg-white/40 p-5 shadow-2xl backdrop-blur-xl">
            {copied && (
              <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-primary">Link copied</p>
            )}
            <div className="grid grid-cols-4 gap-x-2 gap-y-4">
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
      <button type="button" onClick={() => onOpenChange(!open)} className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/50 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground hover:bg-primary-foreground hover:text-primary">
        {open ? <X className="h-4 w-4" /> : <Share2 className="h-4 w-4" />} {open ? "Close" : "Share"}
      </button>
    </div>
  );
}