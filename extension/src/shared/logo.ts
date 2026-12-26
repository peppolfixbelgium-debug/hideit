export const LOGO_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none" aria-hidden="true">
  <rect x="6" y="6" width="116" height="116" rx="30" fill="#0B1020"/>
  <rect x="6" y="6" width="116" height="116" rx="30" stroke="#6366F1" stroke-width="4"/>
  <rect x="30" y="38" width="68" height="52" rx="12" fill="#1E1B4B" stroke="#818CF8" stroke-width="4"/>
  <path d="M40 64c8-12 40-12 48 0-8 12-40 12-48 0Z" stroke="#818CF8" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="64" cy="64" r="8" fill="#10B981"/>
  <path d="M38 90 90 38" stroke="#F8FAFC" stroke-width="8" stroke-linecap="round"/>
  <path d="M38 90 90 38" stroke="#6366F1" stroke-width="3.5" stroke-linecap="round"/>
</svg>
`.trim();

export function logoMarkup(className = "h-8 w-8"): string {
  return `<span class="inline-flex shrink-0 ${className}" aria-hidden="true">${LOGO_SVG}</span>`;
}
