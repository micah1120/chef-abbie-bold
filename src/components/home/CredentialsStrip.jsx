import { ChefHat, Tv, Award } from "lucide-react";

const ITEMS = [
  [ChefHat, "Le Cordon Bleu Graduate"],
  [Tv, "Food Network Competitor"],
  [Award, "Antonin Carême Medal Recipient"],
];

export default function CredentialsStrip({ className = "", integrated = false }) {
  const grid = (
    <div className="grid grid-cols-1 gap-3 px-5 py-3.5 text-center sm:grid-cols-3 md:gap-4 md:px-8 md:py-4">
      {ITEMS.map(([Icon, label]) => (
        <div
          key={label}
          className={`flex items-start justify-center gap-3 text-[10px] uppercase leading-5 tracking-[0.2em] sm:text-xs ${
            integrated ? "text-primary" : "text-primary-foreground"
          }`}
        >
          <Icon className="mt-[0.1rem] h-4 w-4 shrink-0" /> <span>{label}</span>
        </div>
      ))}
    </div>
  );

  if (integrated) {
    return (
      <section
        className={`relative border-t border-primary/10 bg-background backdrop-blur-sm ${className}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-10 h-10 bg-gradient-to-b from-transparent to-[var(--background)]"
        />
        <div className="relative mx-auto max-w-7xl">{grid}</div>
      </section>
    );
  }

  return (
    <section className={`bg-primary text-primary-foreground ${className}`}>
      <div className="mx-auto max-w-7xl">{grid}</div>
    </section>
  );
}