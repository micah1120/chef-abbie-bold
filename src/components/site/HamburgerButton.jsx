import { motion } from "framer-motion";

const spring = { type: "spring", stiffness: 320, damping: 18 };
const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", className: "absolute w-6 h-6" };

export default function HamburgerButton({ open, onClick, className = "lg:hidden" }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label="Toggle menu"
      aria-expanded={open}
      whileTap={{ scale: 0.85 }}
      className={`${className} relative w-11 h-11 rounded-full border border-primary flex items-center justify-center text-foreground`}
    >
      <motion.svg {...svgProps} animate={{ x: open ? 0 : -4, rotate: open ? -45 : 0 }} transition={spring}>
        <path d="M9.5 2v5a2.5 2.5 0 0 0 5 0V2" />
        <path d="M12 2v5" />
        <path d="M12 9.5V22" />
      </motion.svg>
      <motion.svg {...svgProps} animate={{ x: open ? 0 : 4, rotate: open ? 45 : 0 }} transition={spring}>
        <path d="M14 2c-2.5 1.5-4 4.5-4 9h4V2Z" />
        <path d="M12 11v11" />
      </motion.svg>
    </motion.button>
  );
}