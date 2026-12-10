// Solid chef's knife silhouette, tip pointing right; rivet holes and "MENU" are cut out
export default function V2KnifeSvg() {
  return (
    <svg viewBox="0 0 200 44" className="block w-full h-auto" fill="currentColor" aria-hidden="true">
      <defs>
        <mask id="v2-knife-cut">
          <rect width="200" height="44" fill="white" />
          <circle cx="22" cy="19" r="2.6" fill="black" />
          <circle cx="39" cy="19" r="2.6" fill="black" />
          <circle cx="56" cy="19" r="2.6" fill="black" />
          <text x="132" y="28" textAnchor="middle" fill="black" fontSize="13" fontWeight="800" letterSpacing="3.5" fontFamily="Poppins, Arial, sans-serif">MENU</text>
        </mask>
      </defs>
      <g mask="url(#v2-knife-cut)">
        <path d="M68 12 H14 Q6 12 4 18 Q2 25 5 30 Q7 33 11 31 Q15 27 22 26 H68 Z" />
        <path d="M68 11 L80 9 V30 L68 27 Z" />
        <path d="M82 9 H172 Q190 10 198 13 Q184 30 152 36 L88 38 Q82 38 82 34 Z" />
      </g>
    </svg>
  );
}