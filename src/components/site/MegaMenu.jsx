import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { isGroupActive } from "@/lib/nav";

export default function MegaMenu({ item, linkCls }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const cls = `${linkCls({ isActive: isGroupActive(item, pathname) })} inline-flex items-center gap-1`;
  const label = <>{item.label}<ChevronDown className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} /></>;

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {item.to
        ? <Link to={item.to} className={cls} onClick={() => setOpen(false)}>{label}</Link>
        : <button type="button" className={cls} onClick={() => setOpen(!open)} aria-expanded={open}>{label}</button>}
      <AnimatePresence>
        {open && (
          <div className="absolute left-1/2 -translate-x-1/2 top-full pt-5 z-50">
            <motion.div
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-[560px] bg-background border border-border shadow-xl p-3 grid grid-cols-2 gap-1"
            >
              {item.children.map((c) => (
                <Link key={c.to} to={c.to} onClick={() => setOpen(false)}
                  className={`group flex items-start gap-4 p-4 transition-colors hover:bg-cream ${pathname === c.to ? "bg-cream" : ""}`}>
                  <span className="w-11 h-11 shrink-0 rounded-full bg-sky flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                    <c.icon className="w-5 h-5 text-foreground" />
                  </span>
                  <span>
                    <span className="block font-heading text-lg leading-tight text-foreground">{c.label}</span>
                    <span className="block mt-1 text-sm leading-snug text-muted-foreground">{c.desc}</span>
                  </span>
                </Link>
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}