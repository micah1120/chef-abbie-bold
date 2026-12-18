import { motion, useReducedMotion } from "framer-motion";

const STEP = 0.07;
const EASE = [0.22, 1, 0.36, 1];

export default function GhostTitle({ text, as: Tag = "span", className = "", start = 0 }) {
  const reduceMotion = useReducedMotion();
  const chars = Array.from(text ?? "");

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {chars.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          aria-hidden="true"
          initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.75, delay: (start + index) * STEP, ease: EASE }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </Tag>
  );
}

export function ghostTitleDelay(text, start = 0) {
  return start + Array.from(text ?? "").length;
}
