import { NavLink } from "react-router-dom";

export default function MobileNavLink({ item, onClose, small = false }) {
  const { label, to, icon: Icon } = item;
  const inner = (isActive) => (
    <>
      <span className={`${small ? "w-8 h-8" : "w-10 h-10"} rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-12 group-active:scale-90 ${isActive ? "bg-primary" : "bg-cream"}`}>
        <Icon className={`w-4 h-4 ${isActive ? "text-primary-foreground" : "text-foreground"}`} />
      </span>
      {label}
    </>
  );
  const cls = `group flex items-center gap-4 font-heading ${small ? "py-1.5 text-xl" : "py-2.5 text-2xl"}`;
  if (!to) return <span className={`${cls} text-foreground`}>{inner(false)}</span>;
  return (
    <NavLink to={to} end onClick={onClose} className={({ isActive }) => `${cls} ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
      {({ isActive }) => inner(isActive)}
    </NavLink>
  );
}