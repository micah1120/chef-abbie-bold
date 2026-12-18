import { ChefHat, UtensilsCrossed, GraduationCap, CalendarHeart, Mic } from "lucide-react";
import { IMAGES } from "./images";

const ALL_SERVICES = [
  {
    key: "special_appearance",
    title: "Special Appearance",
    icon: Mic,
    image: IMAGES.abbieFoodNetwork,
    tagline: "Demos, talks, and guest spots",
    where: "Your venue, California",
    blurb: "Chef Abbie on site for a cooking demo, a tasting, a talk, or a guest-chef turn at a private or public event.",
    details: ["Cooking demonstrations and tastings", "Talks and brand appearances", "Guest-chef turns", "Private events and festivals"],
  },
  {
    key: "private_chef",
    title: "Private Chef",
    icon: ChefHat,
    image: IMAGES.chefHandsPlating,
    tagline: "An evening at home, elevated",
    blurb: "Multi-course dinners cooked in your kitchen, served at your table, and cleaned up before dessert wine is poured.",
    details: ["Custom seasonal tasting menus", "Intimate dinners for 2 to 12 guests", "Anniversaries, birthdays & date nights", "Wine pairing guidance"],
  },
  {
    key: "catering",
    title: "Catering",
    icon: UtensilsCrossed,
    image: IMAGES.charcuterie,
    tagline: "Gatherings of 15 to 75",
    blurb: "Elegant small to medium events, from garden luncheons and showers to cocktail receptions and family celebrations.",
    details: ["Passed canapés & grazing tables", "Family-style or plated suppers", "Bridal & baby showers, rehearsal dinners", "Staffing & rentals coordination"],
  },
  {
    key: "cooking_lesson",
    hidden: true,
    title: "Cooking Lesson",
    icon: GraduationCap,
    image: IMAGES.familyBread,
    tagline: "Learn at the stove",
    blurb: "Hands-on lessons in classic technique for friends, couples or the whole family, little cooks welcome.",
    details: ["Mother sauces & French basics", "Bread & pastry afternoons", "Family cooking sessions"],
  },
  {
    key: "meal_planning",
    hidden: true,
    title: "Weekly Meals",
    icon: CalendarHeart,
    image: IMAGES.coqAuVin,
    tagline: "Dinners for busy families",
    blurb: "Wholesome, from-scratch meals prepared for your week, written by a fellow parent who understands.",
    details: ["Personalized weekly menus", "Allergy & preference friendly", "Reheating notes included"],
  },
];

// Set `hidden: true` on a service above to temporarily remove it from the site
export const SERVICES = ALL_SERVICES.filter((s) => !s.hidden);

export const serviceSlug = (s) => s.key.replace(/_/g, "-");