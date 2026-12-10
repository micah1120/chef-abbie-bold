import { Home, Heart, ChefHat, BookOpen, Mail, Tv, PenLine, UtensilsCrossed, Images } from "lucide-react";


export const NAV = [
  { label: "Home", to: "/", icon: Home },
  { label: "About Chef", to: "/about", icon: Heart },
  {
    label: "Food", icon: UtensilsCrossed,
    children: [
      { label: "Recipes", to: "/recipes", icon: BookOpen, desc: "Favorites from my kitchen" },
      { label: "Memories", to: "/blog", icon: PenLine, desc: "Stories from the kitchen" },
      { label: "Food Gallery", to: "/gallery", icon: Images, desc: "Boards, plates & table moments" },
    ],
  },
  { label: "Services", to: "/services", icon: ChefHat },
  { label: "Media", to: "/media", icon: Tv },
  { label: "Contact", to: "/contact", icon: Mail },
];

// Flat list of plain links (used by the footer)
export const FLAT_NAV = NAV.flatMap((n) => (n.to ? [n] : n.children));

export const isGroupActive = (item, pathname) =>
  (item.to && (pathname === item.to || pathname.startsWith(item.to + "/"))) ||
  (item.children || []).some((c) => pathname === c.to || pathname.startsWith(c.to + "/"));