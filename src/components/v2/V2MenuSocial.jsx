import { Link } from "react-router-dom";
import { Instagram, Facebook } from "lucide-react";
import { siteConfig } from "@/config/site";

const SOCIAL = [
  { label: "Instagram", href: siteConfig.social.instagram, icon: Instagram },
  { label: "Facebook", href: siteConfig.social.facebook, icon: Facebook },
];

export default function V2MenuSocial({ className = "" }) {
  return (
    <div className={`items-center gap-4 ${className}`}>
      {SOCIAL.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-foreground text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
          <s.icon className="h-5 w-5" />
        </a>
      ))}
      <Link to="/contact" className="ml-2 inline-flex items-center bg-primary px-7 py-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-primary/85">
        Book Now
      </Link>
    </div>
  );
}