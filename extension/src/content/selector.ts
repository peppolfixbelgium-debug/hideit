const UNSTABLE_ID = /^(ember|react|vue|ng-|:r|uid-|radix-|headlessui-|mui-|css-|sc-|jsx-)/i;
const HASHY = /[0-9a-f]{6,}/i;

function cssEscape(value: string): string {
  if (typeof CSS !== "undefined" && typeof CSS.escape === "function") {
    return CSS.escape(value);
  }
  return value.replace(/[^a-zA-Z0-9_-]/g, (char) => `\\${char}`);
}

function attrEscape(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function isStableId(id: string): boolean {
  if (!id || id.length > 64) return false;
  if (UNSTABLE_ID.test(id) || HASHY.test(id)) return false;
  return /^[A-Za-z][\w:-]*$/.test(id);
}

function isUnique(selector: string, root: ParentNode = document): boolean {
  try {
    return root.querySelectorAll(selector).length === 1;
  } catch {
    return false;
  }
}

function stableClasses(el: Element): string[] {
  return Array.from(el.classList).filter((name) => {
    if (!name || name.length > 40) return false;
    if (HASHY.test(name) || UNSTABLE_ID.test(name)) return false;
    if (/^(css|sc|jsx|emotion)-/i.test(name)) return false;
    return /^[A-Za-z_-][\w-]*$/.test(name);
  });
}

function nthOfType(el: Element): number {
  const tag = el.tagName;
  let index = 1;
  let sibling = el.previousElementSibling;
  while (sibling) {
    if (sibling.tagName === tag) index += 1;
    sibling = sibling.previousElementSibling;
  }
  return index;
}

function elementSegment(el: Element): string {
  const tag = el.tagName.toLowerCase();
  if (el.id && isStableId(el.id)) {
    return `${tag}#${cssEscape(el.id)}`;
  }

  const classes = stableClasses(el).slice(0, 2);
  const classPart = classes.map((name) => `.${cssEscape(name)}`).join("");
  const nth = nthOfType(el);
  const parent = el.parentElement;
  const sameTagCount = parent
    ? Array.from(parent.children).filter((child) => child.tagName === el.tagName).length
    : 1;

  if (classPart && parent) {
    const candidate = `${tag}${classPart}`;
    const matches = Array.from(parent.children).filter((child) => {
      try {
        return child.matches(candidate);
      } catch {
        return false;
      }
    });
    if (matches.length === 1) return candidate;
  }

  if (sameTagCount > 1) {
    return `${tag}${classPart}:nth-of-type(${nth})`;
  }
  return `${tag}${classPart}`;
}

export function describeElement(el: Element): string {
  const tag = el.tagName.toLowerCase();
  const id = el.id && isStableId(el.id) ? `#${el.id}` : "";
  const cls = stableClasses(el)[0] ? `.${stableClasses(el)[0]}` : "";
  const text = (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 42);
  const hint = text ? ` · ${text}` : "";
  return `${tag}${id}${cls}${hint}`;
}

export function generateSelector(el: Element): string {
  if (el.id && isStableId(el.id)) {
    const idSelector = `#${cssEscape(el.id)}`;
    if (isUnique(idSelector)) return idSelector;
  }

  const attrNames = ["data-testid", "data-test", "data-qa", "name", "aria-label", "href"];
  for (const attr of attrNames) {
    const value = el.getAttribute(attr);
    if (!value || value.length > 80) continue;
    const selector = `${el.tagName.toLowerCase()}[${attr}="${attrEscape(value)}"]`;
    if (isUnique(selector)) return selector;
  }

  const classes = stableClasses(el);
  if (classes.length > 0) {
    const classSelector = `${el.tagName.toLowerCase()}.${classes
      .slice(0, 3)
      .map((name) => cssEscape(name))
      .join(".")}`;
    if (isUnique(classSelector)) return classSelector;
  }

  const parts: string[] = [];
  let current: Element | null = el;
  while (current && current.nodeType === Node.ELEMENT_NODE && current !== document.documentElement) {
    parts.unshift(elementSegment(current));
    const candidate = parts.join(" > ");
    if (isUnique(candidate)) return candidate;
    if (current.id && isStableId(current.id)) break;
    current = current.parentElement;
  }

  return parts.join(" > ") || el.tagName.toLowerCase();
}

export function isSafeHideTarget(el: Element | null): el is Element {
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  if (tag === "html" || tag === "body" || tag === "head") return false;
  if (el.id === "hideit-root") return false;
  if (el.closest("#hideit-root")) return false;
  return true;
}
