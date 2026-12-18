import { useCallback, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Instagram, Facebook, ChefHat } from "lucide-react";
import BookingDialog from "@/components/booking/BookingDialog";
import { siteConfig } from "@/config/site";
import { V2_NAV } from "@/lib/v2nav";
import { IMAGES } from "@/lib/images";

const RAIL_MARK = IMAGES.loadingMark;

const SOCIAL = [
  { label: "Instagram", href: siteConfig.social.instagram, icon: Instagram },
  { label: "Facebook", href: siteConfig.social.facebook, icon: Facebook },
];

function RailTip() {
  return null;
}

export default function V2Rail({ collapsed = false }) {
  const { pathname } = useLocation();
  const [bookingOpen, setBookingOpen] = useState(false);

  const onNavClick = useCallback((e) => {
    e.currentTarget.blur();
  }, []);

  return (
    <>
    <nav
      aria-label="Site"
      aria-hidden={collapsed}
      className={`fixed left-0 top-0 z-[70] flex h-[100dvh] w-[65px] flex-col items-stretch overflow-visible transition-transform duration-300 ease-out ${
        collapsed ? "-translate-x-full pointer-events-none" : "translate-x-0"
      }`}
    >
      <Link
        to="/"
        aria-label="Chef Abbie home"
        className="group relative block h-[65px] w-full shrink-0 overflow-visible border-0 bg-[var(--v2-navy)] outline-none"
        onClick={onNavClick}
      >
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="v2-rail-mark-tint" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.64 -2.15 -0.21 0 2.3" />
          </filter>
        </svg>
        <img
          src={RAIL_MARK}
          alt=""
          className="pointer-events-none absolute left-1/2 top-1/2 h-[125%] w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover [filter:url(#v2-rail-mark-tint)]"
        />
        <RailTip />
      </Link>

      <div className="flex min-h-0 flex-1 flex-col items-center justify-between overflow-visible border-r border-border/60 bg-[var(--v2-panel)] py-3 shadow-[4px_0_24px_rgb(10_22_40/0.1)] lg:py-4">
        <div className="flex flex-col items-center gap-3 lg:gap-4">
          <div className="flex flex-col items-center gap-1">
            {V2_NAV.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground"
                  }`}
                  onClick={onNavClick}
                >
                  <item.icon className="h-6 w-6" strokeWidth={1.85} />
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 bg-primary-foreground"
                    />
                  )}
                  <RailTip />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-center gap-2.5 lg:gap-3">
          <div className="flex flex-col items-center gap-0.5">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="group relative flex h-11 w-11 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground"
                onClick={onNavClick}
              >
                <s.icon className="h-6 w-6" strokeWidth={1.85} />
                <RailTip />
              </a>
            ))}
          </div>
          <button
            type="button"
            aria-label="Book Now"
            className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/85"
            onClick={(e) => {
              onNavClick(e);
              setBookingOpen(true);
            }}
          >
            <ChefHat className="h-4 w-4" strokeWidth={1.85} />
            <RailTip />
          </button>
        </div>
      </div>
    </nav>
      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} themeClassName="v2-navy-scope" />
    </>
  );
}