import { motion, useReducedMotion } from "framer-motion";

const STEP = 0.07;
const EASE = [0.22, 1, 0.36, 1];

export default function GhostTitle({ text, as: Tag = "span", className = "", start = 0 }) {
  const reduceMotion = useReducedMotion();
  const source = text ?? "";
  const words = source.split(" ");

  if (reduceMotion) {
    return <Tag className={className}>{source}</Tag>;
  }

  let charIndex = 0;

  return (
    <Tag className={`max-w-full ${className}`} aria-label={source}>
      {words.map((word, wordIndex) => {
        const letters = Array.from(word);
        const wordStart = charIndex;
        charIndex += letters.length + 1;
        return (
          <span key={`${word}-${wordIndex}`}>
            {wordIndex > 0 ? " " : null}
            <span className="inline-block max-w-full whitespace-nowrap">
              {letters.map((char, index) => (
                <motion.span
                  key={`${wordStart + index}-${char}`}
                  aria-hidden="true"
                  initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  transition={{ duration: 0.75, delay: (start + wordStart + index) * STEP, ease: EASE }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

export function ghostTitleDelay(text, start = 0) {
  return start + Array.from(text ?? "").length;
}
