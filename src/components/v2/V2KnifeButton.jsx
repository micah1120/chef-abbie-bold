import { useEffect, useRef, useState } from "react";
import { motion, useAnimate } from "framer-motion";
import { X } from "lucide-react";
import V2KnifeSvg from "@/components/v2/V2KnifeSvg";

export default function V2KnifeButton({ open, onToggle, className = "" }) {
  const [scope, animate] = useAnimate();
  const busy = useRef(false);
  const [slammed, setSlammed] = useState(false);
  const [bubbles, setBubbles] = useState([]);

  // the knife fades back in a beat after the nav has slid out of view
  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => setSlammed(false), 2000);
    return () => clearTimeout(t);
  }, [open]);

  const click = async () => {
    if (busy.current) return;
    busy.current = true;
    const el = scope.current;
    await animate([
      // toss: it rises while turning counter-clockwise at a lazy pace, slowing to a stop mid-air tip-down
      [el, { y: -40, rotate: -270 }, { duration: 0.95, ease: [0.2, 0.72, 0.3, 1] }],
      // hang there and finish the spin around its own length
      [el, { rotateX: 720 }, { duration: 0.48, ease: [0.45, 0, 0.55, 1], at: "-0.1" }],
      // slam straight down into place
      [el, { y: 58 }, { duration: 0.09, ease: [0.7, 0, 1, 1] }],
      [el, { y: [58, 51, 55] }, { duration: 0.14, ease: "easeOut" }],
      // and vanish, handing over to the close button
      [el, { opacity: 0 }, { duration: 0.1 }],
    ]);
    busy.current = false;
    setSlammed(true);
    onToggle();
  };

  // bubble burst from the close icon as the menu lifts away
  const close = () => {
    const id = Date.now();
    setBubbles((b) => [...b, id]);
    setTimeout(() => setBubbles((b) => b.filter((x) => x !== id)), 700);
    onToggle();
  };

  return (
    <button
      type="button"
      onClick={open ? close : slammed ? undefined : click}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className={`relative isolate block p-2 transition-[color,transform] duration-200 hover:scale-95 active:scale-90 ${className}`}
    >
      {bubbles.map((id) => (
        <motion.span
          key={id}
          aria-hidden="true"
          initial={{ scale: 0.5, opacity: 0.45 }}
          animate={{ scale: 2.6, opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-primary-foreground/50"
        />
      ))}
      {bubbles.map((id) => (
        <motion.span
          key={`ring-${id}`}
          aria-hidden="true"
          initial={{ scale: 0.7, opacity: 0.7 }}
          animate={{ scale: 3.4, opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="pointer-events-none absolute inset-0 -z-10 rounded-full border-2 border-primary-foreground/70"
        />
      ))}
      {slammed ? (
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={open ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: open ? 0.35 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-current text-primary-foreground/60 transition-colors hover:text-primary-foreground lg:h-12 lg:w-12"
        >
          <X className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={2.5} />
        </motion.span>
      ) : (
        <motion.div
          ref={scope}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformPerspective: 600, willChange: "transform" }}
          className="w-[120px] tab:w-[140px] lg:w-[155px] drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
        >
          <motion.div
            animate={{ opacity: [1, 0.5, 1], scale: [1, 1.05, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <V2KnifeSvg />
          </motion.div>
        </motion.div>
      )}
    </button>
  );
}