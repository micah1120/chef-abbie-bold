import MobileNavLink from "./MobileNavLink";
import MobileNavGroup from "./MobileNavGroup";
import { AnimatePresence, motion } from "framer-motion";
import BookChefButton from "@/components/booking/BookChefButton";

const list = { open: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } }, closed: {} };
const item = {
  open: { opacity: 1, x: 0, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 20 } },
  closed: { opacity: 0, x: -24, rotate: -4 },
};

export default function MobileNav({ open, nav, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:hidden absolute inset-x-0 top-full z-30 h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-background px-5 border-b border-border"
        >
          <motion.ul variants={list} initial="closed" animate="open" className="py-6 flex flex-col gap-1">
            {nav.map((n) => (
              <motion.li key={n.label} variants={item}>
                {n.children ? <MobileNavGroup item={n} onClose={onClose} /> : <MobileNavLink item={n} onClose={onClose} />}
              </motion.li>
            ))}
            <motion.li variants={item} className="pt-4">
              <BookChefButton className="!border-primary !text-primary hover:!bg-primary/70 hover:!border-transparent hover:!text-primary-foreground" />
            </motion.li>
          </motion.ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}