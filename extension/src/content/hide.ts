import type { HideRule } from "../shared/types.js";

const STYLE_ID = "hideit-applied-rules";

export function sanitizeSelector(selector: string): string | null {
  if (!selector || selector.length > 500) return null;
  if (/[{};]/.test(selector)) return null;
  try {
    document.querySelector(selector);
    return selector;
  } catch {
    return null;
  }
}

export function buildHideCss(rules: HideRule[], paused: boolean, enabled: boolean): string {
  if (!enabled || paused) return "";
  return rules
    .filter((rule) => rule.enabled)
    .map((rule) => sanitizeSelector(rule.selector))
    .filter((selector): selector is string => Boolean(selector))
    .map((selector) => `${selector}{display:none!important;}`)
    .join("");
}

export function applyHideRules(rules: HideRule[], paused: boolean, enabled: boolean): boolean {
  const root = document.documentElement;
  if (!root) return false;
  let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    root.appendChild(style);
  }
  style.textContent = buildHideCss(rules, paused, enabled);
  return Boolean(style.textContent);
}

export function watchStyleIntegrity(onMissing: () => void): MutationObserver {
  let timer: number | null = null;
  const observer = new MutationObserver(() => {
    if (document.getElementById(STYLE_ID)) return;
    if (timer !== null) return;
    timer = window.setTimeout(() => {
      timer = null;
      if (!document.getElementById(STYLE_ID)) onMissing();
    }, 250);
  });
  // Only the root's direct children can remove our style element; never watch
  // the whole page subtree on every site.
  observer.observe(document.documentElement, { childList: true, subtree: false });
  return observer;
}
