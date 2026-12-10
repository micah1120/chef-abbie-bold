export default function FilmCameraIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="6.5" cy="6" r="2.75" />
      <circle cx="13" cy="5" r="3.25" />
      <rect x="3" y="10" width="13" height="8" rx="2" />
      <path d="M16 13l5-2.5v7L16 15" />
      <path d="M8 18l-2 4M11 18l2 4" />
    </svg>
  );
}