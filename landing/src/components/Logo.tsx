type LogoProps = { className?: string };

/* HideIt v5 mark: EQ bars flatlining — charcoal, signal yellow, hot pink, bone. */
export function Logo({ className = "h-9 w-9" }: LogoProps) {
  return (
    <span className={`logo-mark inline-flex shrink-0 ${className}`} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
        <rect x="4" y="4" width="120" height="120" fill="#141318" stroke="#ffd400" strokeWidth="7" />
        <rect x="30" y="26" width="15" height="76" fill="#ffd400" />
        <rect x="57" y="46" width="15" height="56" fill="#ff2e88" />
        <rect x="84" y="88" width="15" height="14" fill="#f4f1e8" />
      </svg>
    </span>
  );
}
