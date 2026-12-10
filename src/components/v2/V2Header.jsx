import { Link, useLocation } from "react-router-dom";
import { V2_MARK, V2_NAV } from "@/lib/v2nav";

const NAV_PATHS = V2_NAV.map((n) => n.to);

export default function V2Header() {
  const { pathname } = useLocation();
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