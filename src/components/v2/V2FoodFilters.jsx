import {
  CalendarDays,
  ConciergeBell,
  Ellipsis,
  LayoutGrid,
  Sparkles,
  Users,
} from "lucide-react";

const CATEGORY_ICONS = {
  All: LayoutGrid,
  Holidays: Sparkles,
  Gatherings: Users,
  Events: CalendarDays,
  Catering: ConciergeBell,
  Etc: Ellipsis,
};

export default function V2FoodFilters({ categories, active, onChange }) {
  return (
    <nav aria-label="Recipe categories" className="border-b border-primary/35">
      <div className="-mx-5 flex gap-0 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {categories.map((c) => {
          const selected = active === c;
          const Icon = CATEGORY_ICONS[c] ?? LayoutGrid;
          return (
            <button
              key={c}
              type="button"
              onClick={() => onChange(c)}
              aria-pressed={selected}
              className={`group relative shrink-0 px-4 pb-3 pt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:px-5 lg:pb-4 lg:pt-2 ${
                selected ? "text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              <span className="block h-10 overflow-hidden">
                <span className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2 group-focus-visible:-translate-y-1/2">
                  <span className="flex h-10 items-center justify-center font-body text-xs font-bold uppercase tracking-[0.28em]">
                    {c}
                  </span>
                  <span className="flex h-10 items-center justify-center" aria-hidden>
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                </span>
              </span>
              <span
                aria-hidden
                className={`absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-primary transition-opacity lg:inset-x-4 ${
                  selected ? "opacity-100" : "opacity-0 group-hover:opacity-70"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}