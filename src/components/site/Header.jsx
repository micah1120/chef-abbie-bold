import { useState } from "react";
import { NavLink } from "react-router-dom";
import { MapPin } from "lucide-react";
import Logo from "./Logo";
import BookChefButton from "@/components/booking/BookChefButton";
import HamburgerButton from "./HamburgerButton";
import MobileNav from "./MobileNav";
import MegaMenu from "./MegaMenu";
import { NAV } from "@/lib/nav";

const linkCls = ({ isActive }) =>
  `relative py-1 text-base transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:bg-foreground after:origin-left after:transition-transform after:duration-300 ${isActive ? "text-foreground font-medium after:scale-x-100" : "text-muted-foreground hover:text-foreground after:scale-x-0 hover:after:scale-x-100"}`;

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur">
      <div className="w-full max-w-7xl mx-auto px-5 md:px-8">
        <div className="h-20 flex items-center justify-between gap-6 border-b border-border">
          <div className="flex items-center gap-6 lg:gap-12 min-w-0">
            <Logo />
            <nav className="hidden md:flex items-center gap-5 lg:gap-8">
              {NAV.map((n) => n.children
                ? <MegaMenu key={n.label} item={n} linkCls={linkCls} />
                : <NavLink key={n.to} to={n.to} end className={linkCls}>{n.label}</NavLink>)}
            </nav>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-base text-muted-foreground">
              <MapPin className="w-4 h-4" /> Bay Area, California
            </span>
            <BookChefButton className="hidden sm:inline-flex !border-primary !text-primary hover:!bg-primary/70 hover:!border-transparent hover:!text-primary-foreground" />
            <HamburgerButton open={open} onClick={() => setOpen(!open)} className="md:hidden" />
          </div>
        </div>
        <MobileNav open={open} nav={NAV} onClose={() => setOpen(false)} />
      </div>
    </header>
  );
}