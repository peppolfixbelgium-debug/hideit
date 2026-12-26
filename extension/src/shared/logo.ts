/* HideIt v5 mark: EQ bars flatlining — charcoal, signal yellow, hot pink, bone. */
export const LOGO_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none" aria-hidden="true">
  <rect x="4" y="4" width="120" height="120" fill="#141318" stroke="#ffd400" stroke-width="7"/>
  <rect x="30" y="26" width="15" height="76" fill="#ffd400"/>
  <rect x="57" y="46" width="15" height="56" fill="#ff2e88"/>
  <rect x="84" y="88" width="15" height="14" fill="#f4f1e8"/>
</svg>
`.trim();

export function logoMarkup(className = "h-8 w-8"): string {
  return `<span class="inline-flex shrink-0 ${className}" aria-hidden="true">${LOGO_SVG}</span>`;
}
