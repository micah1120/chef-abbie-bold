import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";

export const rise = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function MosaicTile({ src, alt, delay = 0, className = "", focalPointY }) {
  return (
    <motion.div {...rise(delay)} className={`group relative overflow-hidden bg-sky ${className}`}>
      <Image
        src={src}
        alt={alt}
        focalPointX={focalPointY !== undefined ? 0.5 : undefined}
        focalPointY={focalPointY}
        className="w-full h-full transition-transform duration-[800ms] group-hover:scale-[1.04]"
      />
    </motion.div>
  );
}