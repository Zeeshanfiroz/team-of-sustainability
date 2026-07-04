import { getTone } from "@/lib/visualTone";

// Renders a generated gradient tile with a centered icon in place of a
// real photo. Swap for a real <img> once photography is available —
// each data item already carries an `id` that can double as an image key.
export default function PlaceholderImage({
  seed,
  icon: Icon,
  label,
  aspect = "aspect-video",
  className = "",
}) {
  const tone = getTone(seed);

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl ${aspect} ${className}`}
      style={{ background: `linear-gradient(135deg, ${tone.from}, ${tone.to})` }}
    >
      {Icon ? <Icon size={28} color={tone.accent} strokeWidth={1.5} aria-hidden="true" /> : null}
      {label ? (
        <span
          className="field-label absolute bottom-2 left-2.5 right-2.5 truncate text-[10px]"
          style={{ color: tone.accent }}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}
