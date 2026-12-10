import { Link } from "react-router-dom";

import { IMAGES } from "@/lib/images";

const MARK = IMAGES.chefMark;

export default function Logo({ className = "text-3xl md:text-4xl" }) {
  return (
    <Link to="/" aria-label="Chef Abbie home" className={`inline-flex shrink-0 items-center leading-none ${className}`}>
      <img src={MARK} alt="" aria-hidden="true" className="block h-[1.5em] w-auto max-w-none shrink-0 object-contain" />
    </Link>
  );
}