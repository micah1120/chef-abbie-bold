import { SERVICES } from "@/lib/services";

export default function BookingServices({ value, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {SERVICES.map(({ key, title, tagline, icon: Icon }) => {
        const on = value === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            aria-pressed={on}
            data-selected={on ? "true" : "false"}
            className={`booking-service-card min-w-0 flex flex-col sm:flex-row items-start gap-2 sm:gap-3 rounded-lg border p-3 sm:p-4 text-left transition-colors ${
              on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground"
            }`}
          >
            <span className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center ${on ? "bg-primary-foreground/15" : "bg-cream"}`}>
              <Icon className="w-4 h-4" />
            </span>
            <span className="min-w-0 break-words">
              <span className="block font-heading text-base leading-tight sm:text-lg">{title}</span>
              <span className={`block text-xs mt-1 ${on ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{tagline}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}