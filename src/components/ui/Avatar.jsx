import { getTone } from "@/lib/visualTone";

export default function Avatar({ name, size = 64, className = "" }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const tone = getTone(name);

  return (
    <div
      className={`flex items-center justify-center rounded-full font-display font-bold text-mist shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, ${tone.from}, ${tone.to})`,
        boxShadow: `0 0 0 1px ${tone.accent}40`,
      }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
