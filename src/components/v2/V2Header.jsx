import { Link, useLocation } from "react-router-dom";
import { IMAGES } from "@/lib/images";
import { V2_MARK, V2_NAV } from "@/lib/v2nav";

const NAV_PATHS = V2_NAV.map((n) => n.to);

function RailLogo() {
  return (
    <Link
      to="/"
      aria-label="Chef Abbie home"
      className="relative block h-[65px] w-[65px] shrink-0 overflow-hidden bg-[var(--v2-navy)]"
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="v2-agreement-mark-tint" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.64 -2.15 -0.21 0 2.3" />
        </filter>
      </svg>
      <img
        src={IMAGES.loadingMark}
        alt=""
        className="pointer-events-none absolute left-1/2 top-1/2 h-[125%] w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover [filter:url(#v2-agreement-mark-tint)]"
      />
    </Link>
  );
}

export default function V2Header({ plain = false }) {
  const { pathname } = useLocation();
  if (plain) {
    return (
      <header className="absolute left-0 top-0 z-[60]">
        <RailLogo />
      </header>
    );
  }
  return (
    <header className="absolute left-[65px] right-0 top-0 z-[60] flex items-start justify-between p-4 lg:p-6">
      {NAV_PATHS.includes(pathname) ? <div /> : (
        <Link to="/" aria-label="Chef Abbie home" className="block">
          <img src={V2_MARK} alt="Chef Abbie" className="block h-10 lg:h-14 w-auto opacity-90" />
        </Link>
      )}
    </header>
  );
}