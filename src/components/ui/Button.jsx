import { Link } from "react-router-dom";
import { useMagnetic } from "@/hooks/useMagnetic";

const VARIANTS = {
  primary:
    "bg-gradient-to-r from-emerald to-teal text-void-deep font-semibold glow-emerald hover:brightness-110",
  secondary:
    "border border-white/15 text-mist hover:border-emerald/60 hover:text-emerald-glow",
  ghost: "text-mist/70 hover:text-mist",
};

export default function Button({
  children,
  variant = "primary",
  to,
  href,
  icon: Icon,
  className = "",
  ...props
}) {
  // Only primary CTAs get the magnetic pull — kept rare so it stays a
  // "wow" detail instead of an effect slapped on every button.
  const magneticRef = useMagnetic(variant === "primary" ? 0.3 : 0);
  const classes = `inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm transition-colors duration-300 ${VARIANTS[variant]} ${className}`;

  const content = (
    <>
      {children}
      {Icon ? <Icon size={16} aria-hidden="true" /> : null}
    </>
  );

  if (to) {
    return (
      <Link ref={magneticRef} to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a ref={magneticRef} href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button ref={magneticRef} type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
