export default function LineField({ label, as = "input", className = "", ...props }) {
  const Tag = as;
  return (
    <label className={`block ${className}`}>
      <span className="text-xs text-muted-foreground">{label}</span>
      <Tag
        {...props}
        className="mt-1 w-full bg-transparent border-0 border-b border-border focus:border-foreground focus:outline-none py-2 text-sm placeholder:text-muted-foreground/60 transition-colors resize-none"
      />
    </label>
  );
}