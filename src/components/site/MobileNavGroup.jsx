import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import MobileNavLink from "./MobileNavLink";
import { isGroupActive } from "@/lib/nav";

export default function MobileNavGroup({ item, onClose }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const active = isGroupActive(item, pathname);
  const links = item.children;

  return (
    <>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
        className={`group w-full flex items-center gap-4 py-2.5 font-heading text-2xl ${active ? "text-foreground" : "text-muted-foreground"}`}>
        <span className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-active:scale-90 ${active ? "bg-primary" : "bg-cream"}`}>
          <item.icon className={`w-4 h-4 ${active ? "text-primary-foreground" : "text-foreground"}`} />
        </span>
        {item.label}
        <ChevronDown className={`ml-auto w-5 h-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden ml-5 pl-6 border-l border-border flex flex-col gap-0.5">
            {links.map((c) => <li key={c.to}><MobileNavLink item={c} onClose={onClose} small /></li>)}
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  );
}