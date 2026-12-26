type LogoProps = {
  className?: string;
};

export function Logo({ className = "h-9 w-9" }: LogoProps) {
  return (
    <span className={`logo-mark inline-flex shrink-0 ${className}`} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
        <rect x="6" y="6" width="116" height="116" rx="30" fill="#0B1020" />
        <rect x="6" y="6" width="116" height="116" rx="30" stroke="#6366F1" strokeWidth="4" />
        <rect x="30" y="38" width="68" height="52" rx="12" fill="#1E1B4B" stroke="#818CF8" strokeWidth="4" />
        <path
          d="M40 64c8-12 40-12 48 0-8 12-40 12-48 0Z"
          stroke="#818CF8"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="64" cy="64" r="8" fill="#10B981" />
        <path d="M38 90 90 38" stroke="#F8FAFC" strokeWidth="8" strokeLinecap="round" />
        <path d="M38 90 90 38" stroke="#6366F1" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}
