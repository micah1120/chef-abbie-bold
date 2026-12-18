import { Home, Heart, UtensilsCrossed, CalendarDays, Send } from "lucide-react";
import FilmCameraIcon from "@/components/site/FilmCameraIcon";
import { IMAGES } from "@/lib/images";

export const V2_MARK = IMAGES.chefMarkHd;

// same icons as the original site's navigation
export const V2_NAV = [
  { label: "Home", to: "/", icon: Home },
  { label: "About", to: "/about", icon: Heart },
  { label: "Food", to: "/food", icon: UtensilsCrossed },
  { label: "Media", to: "/media", icon: FilmCameraIcon },
  { label: "Events", to: "/events", icon: CalendarDays },
  { label: "Book Chef", to: "/contact", icon: Send },
];
