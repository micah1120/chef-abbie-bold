import { Link } from "react-router-dom";

const STYLES = {
  solid: "bg-primary/70 text-primary-foreground hover:bg-primary",
  outline: "border border-foreground/80 text-foreground hover:bg-primary hover:text-primary-foreground",
};

export default function PillLink({ to, variant = "outline", className = "", children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-2.5 text-sm font-medium transition-colors duration-300 disabled:opacity-60 ${STYLES[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
  return <button type="button" className={cls} {...props}>{children}</button>;
}