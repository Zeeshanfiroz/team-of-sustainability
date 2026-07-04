export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  gradient = false,
  className = "",
}) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignClass} max-w-2xl ${className}`}>
      {eyebrow ? (
        <span className="field-label mb-3 text-xs text-gold">{eyebrow}</span>
      ) : null}
      <h2
        className={`font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl ${
          gradient ? "text-gradient" : "text-mist"
        }`}
      >
        {title}
      </h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-mist/60">{description}</p> : null}
    </div>
  );
}
