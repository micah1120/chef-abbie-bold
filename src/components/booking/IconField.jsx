export default function IconField({ icon: Icon, as = "input", ...props }) {
  const Tag = as;
  return (
    <label className="booking-field flex items-start gap-3 border-b border-border transition-colors focus-within:border-foreground">
      <Icon className="booking-field-icon w-4 h-4 mt-3 shrink-0 text-muted-foreground" />
      <Tag
        {...props}
        className="w-full bg-transparent border-0 focus:outline-none py-2.5 text-sm placeholder:text-muted-foreground/70 resize-none"
      />
    </label>
  );
}