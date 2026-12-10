import { Link } from "react-router-dom";
import Logo from "./Logo";
import { FLAT_NAV } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="bg-background">
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <Logo className="text-2xl lg:text-3xl" />
        <p className="mt-5 text-sm lg:text-base text-muted-foreground leading-7">
          Private dining and intimate catering across the Bay Area, cooked with classical technique and a mother's heart.
        </p>
        <nav className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {FLAT_NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm lg:text-base text-muted-foreground hover:text-foreground transition-colors">{n.label}</Link>
          ))}
          <Link to="/payment" className="text-sm lg:text-base text-muted-foreground hover:text-foreground transition-colors">Make a Payment</Link>
          <Link to="/service-agreement" className="text-sm lg:text-base text-muted-foreground hover:text-foreground transition-colors">Service Agreement</Link>
        </nav>
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-sm lg:text-base text-muted-foreground">
          <span>Serving the Bay Area</span>
          <span>© {new Date().getFullYear()} Chef Abbie</span>
        </div>
      </div>
    </footer>
  );
}