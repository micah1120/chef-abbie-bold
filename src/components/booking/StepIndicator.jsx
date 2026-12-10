function stepState(i, current) {
  if (i < current) return "complete";
  if (i === current) return "current";
  return "upcoming";
}

export default function StepIndicator({ steps, current }) {
  return (
    <div className="flex items-center gap-2 mb-6">
      {steps.map((label, i) => {
        const state = stepState(i, current);
        return (
          <div key={label} className="flex-1">
            <div
              data-state={state}
              className="booking-step-bar h-1 rounded-full bg-border transition-colors duration-300 data-[state=complete]:bg-primary data-[state=current]:bg-primary"
            />
            <p
              data-state={state}
              className="booking-step-label mt-2 text-[11px] uppercase tracking-widest text-muted-foreground data-[state=current]:font-semibold data-[state=current]:text-foreground"
            >
              {i + 1}. {label}
            </p>
          </div>
        );
      })}
    </div>
  );
}