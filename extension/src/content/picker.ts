import { describeElement, generateSelector, isSafeHideTarget } from "./selector";

export interface PickerCallbacks {
  onPick: (payload: { selector: string; label: string }) => void;
  onCancel: () => void;
}

const HOST_ID = "hideit-root";

export class ElementPicker {
  private host: HTMLDivElement | null = null;
  private shadow: ShadowRoot | null = null;
  private highlight: HTMLDivElement | null = null;
  private pill: HTMLDivElement | null = null;
  private toast: HTMLDivElement | null = null;
  private current: Element | null = null;
  private active = false;
  private toastTimer: number | null = null;
  private callbacks: PickerCallbacks;

  constructor(callbacks: PickerCallbacks) {
    this.callbacks = callbacks;
  }

  isActive(): boolean {
    return this.active;
  }

  start(): void {
    this.ensureUi();
    this.active = true;
    document.documentElement.style.cursor = "crosshair";
    this.setBannerVisible(true);
    window.addEventListener("mousemove", this.onMove, true);
    window.addEventListener("click", this.onClick, true);
    window.addEventListener("keydown", this.onKey, true);
    window.addEventListener("scroll", this.onScroll, true);
  }

  stop(): void {
    this.active = false;
    this.current = null;
    document.documentElement.style.cursor = "";
    this.setBannerVisible(false);
    this.hideHighlight();
    window.removeEventListener("mousemove", this.onMove, true);
    window.removeEventListener("click", this.onClick, true);
    window.removeEventListener("keydown", this.onKey, true);
    window.removeEventListener("scroll", this.onScroll, true);
  }

  showToast(message: string, actionLabel: string, onAction: () => void): void {
    this.ensureUi();
    if (!this.toast) return;
    this.toast.innerHTML = "";
    const text = document.createElement("span");
    text.textContent = message;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = actionLabel;
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      onAction();
      this.hideToast();
    });
    this.toast.append(text, button);
    this.toast.dataset.open = "true";
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.hideToast(), 4200);
  }

  private hideToast(): void {
    if (this.toast) this.toast.dataset.open = "false";
  }

  private ensureUi(): void {
    if (this.host && document.documentElement.contains(this.host)) return;

    this.host = document.createElement("div");
    this.host.id = HOST_ID;
    this.host.style.all = "initial";
    this.host.style.position = "fixed";
    this.host.style.inset = "0";
    this.host.style.zIndex = "2147483646";
    this.host.style.pointerEvents = "none";
    this.shadow = this.host.attachShadow({ mode: "open" });
    this.shadow.innerHTML = `
      <style>
        :host { all: initial; }
        .banner, .pill, .toast, .highlight { font-family: Inter, ui-sans-serif, system-ui, sans-serif; }
        .banner {
          position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
          background: #0B1020; color: #F8FAFC; border: 1px solid #6366F1;
          border-radius: 999px; padding: 8px 14px; font-size: 12px; letter-spacing: 0.01em;
          box-shadow: 0 10px 30px rgba(11,16,32,.35); display: none; pointer-events: none;
        }
        .banner[data-open="true"] { display: block; }
        .highlight {
          position: fixed; border: 2px solid #6366F1; border-radius: 8px;
          box-shadow: 0 0 0 4px rgba(99,102,241,.22), 0 0 28px rgba(99,102,241,.45);
          background: rgba(99,102,241,.10); display: none; pointer-events: none;
        }
        .pill {
          position: fixed; background: #0B1020; color: #F8FAFC; border: 1px solid #818CF8;
          border-radius: 999px; padding: 4px 8px; font-size: 11px; display: none;
          pointer-events: none; white-space: nowrap;
        }
        .toast {
          position: fixed; right: 16px; bottom: 16px; display: none; align-items: center; gap: 10px;
          background: #0B1020; color: #F8FAFC; border: 1px solid rgba(129,140,248,.5);
          border-radius: 14px; padding: 10px 12px; font-size: 13px; pointer-events: auto;
          box-shadow: 0 16px 40px rgba(11,16,32,.4);
        }
        .toast[data-open="true"] { display: flex; }
        .toast button {
          border: 0; background: #6366F1; color: white; border-radius: 999px;
          padding: 6px 10px; font-weight: 600; cursor: pointer;
        }
      </style>
      <div class="banner" role="status" aria-live="polite">Click an element to hide it · ↑ parent · ↓ child · Enter hide · Esc cancel</div>
      <div class="highlight"></div>
      <div class="pill"></div>
      <div class="toast" role="status" aria-live="polite"></div>
    `;
    this.highlight = this.shadow.querySelector(".highlight");
    this.pill = this.shadow.querySelector(".pill");
    this.toast = this.shadow.querySelector(".toast");
    document.documentElement.appendChild(this.host);
  }

  private setBannerVisible(visible: boolean): void {
    const banner = this.shadow?.querySelector(".banner") as HTMLDivElement | null;
    if (banner) banner.dataset.open = visible ? "true" : "false";
  }

  private hideHighlight(): void {
    if (this.highlight) this.highlight.style.display = "none";
    if (this.pill) this.pill.style.display = "none";
  }

  private onMove = (event: MouseEvent): void => {
    if (!this.active) return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    if (!isSafeHideTarget(target)) {
      this.hideHighlight();
      this.current = null;
      return;
    }
    this.current = target;
    this.draw(target);
  };

  private onScroll = (): void => {
    if (this.active && this.current) this.draw(this.current);
  };

  private onClick = (event: MouseEvent): void => {
    if (!this.active) return;
    const path = event.composedPath();
    if (this.host && path.includes(this.host)) return;
    event.preventDefault();
    event.stopPropagation();
    const target = this.current ?? (event.target instanceof Element ? event.target : null);
    if (!isSafeHideTarget(target)) return;
    const selector = generateSelector(target);
    const label = describeElement(target);
    this.stop();
    this.callbacks.onPick({ selector, label });
  };

  private onKey = (event: KeyboardEvent): void => {
    if (!this.active) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      this.stop();
      this.callbacks.onCancel();
      return;
    }
    if (event.key === "ArrowUp" && this.current?.parentElement && isSafeHideTarget(this.current.parentElement)) {
      event.preventDefault();
      this.current = this.current.parentElement;
      this.draw(this.current);
      return;
    }
    if (event.key === "ArrowDown" && this.current?.firstElementChild && isSafeHideTarget(this.current.firstElementChild)) {
      event.preventDefault();
      this.current = this.current.firstElementChild;
      this.draw(this.current);
      return;
    }
    if (event.key === "Enter" && this.current && isSafeHideTarget(this.current)) {
      event.preventDefault();
      event.stopPropagation();
      const selector = generateSelector(this.current);
      const label = describeElement(this.current);
      this.stop();
      this.callbacks.onPick({ selector, label });
    }
  };

  private draw(el: Element): void {
    if (!this.highlight || !this.pill) return;
    const rect = el.getBoundingClientRect();
    this.highlight.style.display = "block";
    this.highlight.style.top = `${rect.top}px`;
    this.highlight.style.left = `${rect.left}px`;
    this.highlight.style.width = `${Math.max(rect.width, 0)}px`;
    this.highlight.style.height = `${Math.max(rect.height, 0)}px`;

    const tag = el.tagName.toLowerCase();
    this.pill.style.display = "block";
    this.pill.textContent = `${tag}  ${Math.round(rect.width)}×${Math.round(rect.height)}`;
    const pillTop = rect.top > 28 ? rect.top - 26 : rect.bottom + 8;
    this.pill.style.top = `${pillTop}px`;
    this.pill.style.left = `${Math.max(8, rect.left)}px`;
  }
}
