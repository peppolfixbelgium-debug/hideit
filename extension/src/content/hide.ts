import type { HideRule } from "../shared/types";

const STYLE_ID = "hideit-applied-rules";

function sanitizeSelector(selector: string): string | null {
  if (!selector || selector.length > 500) return null;
  if (/[{};]/.test(selector)) return null;
  try {
    document.querySelector(selector);
    return selector;
  } catch {
    return null;
  }
}

export function applyHideRules(rules: HideRule[], paused: boolean, enabled: boolean): void {
  const root = document.documentElement;
  if (!root) return;

  let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    root.appendChild(style);
  }

  if (!enabled || paused) {
    style.textContent = "";
    return;
  }

  const css = rules
    .filter((rule) => rule.enabled)
    .map((rule) => sanitizeSelector(rule.selector))
    .filter((selector): selector is string => Boolean(selector))
    .map((selector) => `${selector}{display:none!important;}`)
    .join("");

  style.textContent = css;
}

export function watchStyleIntegrity(onMissing: () => void): MutationObserver {
  const observer = new MutationObserver(() => {
    if (!document.getElementById(STYLE_ID)) {
      onMissing();
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  return observer;
}
