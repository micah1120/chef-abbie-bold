import { motion } from "framer-motion";
import { V2_MARK } from "@/lib/v2nav";

export default function V2Watermark({ opacity = 0.045, className = "" }) {
  return (
    <motion.img src={V2_MARK} alt="" aria-hidden="true"
      initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity, scale: 1 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none absolute -right-[12%] top-[-7.5%] -z-10 h-[115%] w-auto max-w-none ${className}`} />
  );
}