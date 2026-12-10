import { Check } from "lucide-react";
import { SERVICES } from "@/lib/services";

export default function ServicePicker({ value, onChange }) {
  const toggle = (key) =>
    onChange(value.includes(key) ? value.filter((k) => k !== key) : [...value, key]);

  return (
    <div className="flex flex-wrap gap-3">
      {[...SERVICES, { key: "special_event", title: "Special Event or Appearance" }].map((s) => {
        const on = value.includes(s.key);
        return (
          <button
            key={s.key}
            type="button"
            onClick={() => toggle(s.key)}
            aria-pressed={on}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm transition-colors ${
              on ? "bg-primary border-primary text-primary-foreground" : "border-border text-foreground hover:border-foreground"
            }`}
          >
            {on && <Check className="w-3.5 h-3.5" />}
            {s.title}
          </button>
        );
      })}
    </div>
  );
}