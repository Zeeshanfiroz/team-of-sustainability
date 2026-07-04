const TONES = {
  emerald: "border-emerald text-emerald-glow",
  teal: "border-teal text-teal",
  gold: "border-gold text-gold",
  neutral: "border-white/25 text-mist/60",
};

// The recurring "stamp" motif: dashed border, uppercase mono label.
// Used for categories, statuses, and tags throughout the site.
export default function Badge({ children, tone = "emerald", className = "" }) {
  return (
    <span
      className={`field-label inline-block rounded-md border border-dashed px-2.5 py-1 text-[11px] ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
