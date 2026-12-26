import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/jetbrains-mono/400.css";
import { logoMarkup } from "../shared/logo";
import { deleteRule, getSettings, getSite, updateRule } from "../shared/storage";
import { applyTheme, watchSystemTheme } from "../shared/theme";
import type { HideItMessage, PageState, SiteState } from "../shared/types";

const root = document.querySelector<HTMLDivElement>("#app");
if (!root) throw new Error("HideIt popup root missing");
const app: HTMLDivElement = root;

let hostname = "";
let tabId: number | null = null;
let stopWatchingTheme: () => void = () => undefined;

async function getActiveTab(): Promise<chrome.tabs.Tab | undefined> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  // Never fall back to another tab: the user must act on the page they see.
  return tab;
}

async function send(message: HideItMessage): Promise<PageState | null> {
  if (!tabId) return null;
  try {
    return (await chrome.tabs.sendMessage(tabId, message)) as PageState;
  } catch {
    try {
      await chrome.scripting.executeScript({
        target: { tabId },
        files: ["content.js"],
      });
      return (await chrome.tabs.sendMessage(tabId, message)) as PageState;
    } catch {
      return null;
    }
  }
}

function isWebUrl(url?: string): boolean {
  return Boolean(url && (url.startsWith("http://") || url.startsWith("https://")));
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderUnsupported(): void {
  app.innerHTML = `
    <header class="mb-4 flex items-center gap-3">
      ${logoMarkup("h-9 w-9")}
      <div>
        <p class="font-display text-lg font-semibold tracking-tight">HideIt</p>
        <p class="text-xs text-slate-500 dark:text-slate-400">Saved element hider</p>
      </div>
    </header>
    <div class="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
      Open a regular website to hide clutter. HideIt works on everyday pages, then remembers your choices the next time you visit.
    </div>
    <button id="open-settings" class="mt-4 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium dark:border-slate-700">Settings</button>
  `;
  document.querySelector("#open-settings")?.addEventListener("click", () => chrome.runtime.openOptionsPage());
}

function render(site: SiteState, page: PageState | null, enabled: boolean): void {
  const hiddenCount = page?.hiddenCount ?? site.rules.filter((rule) => rule.enabled).length;
  const paused = page?.paused ?? site.paused;
  const rules = site.rules
    .map(
      (rule) => `
      <li class="flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900">
        <button data-toggle="${rule.id}" class="mt-0.5 h-5 w-9 shrink-0 rounded-full ${rule.enabled && !paused ? "bg-emerald" : "bg-slate-300 dark:bg-slate-600"}" role="switch" aria-checked="${rule.enabled && !paused}" aria-label="Toggle rule ${escapeHtml(rule.label)}">
          <span class="block h-4 w-4 translate-x-0.5 rounded-full bg-white transition ${rule.enabled && !paused ? "translate-x-4" : ""}"></span>
        </button>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-medium">${escapeHtml(rule.label)}</p>
          <p class="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(rule.selector)}</p>
        </div>
        <button data-delete="${rule.id}" class="rounded-lg px-2 py-1 text-xs text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">Delete</button>
      </li>`,
    )
    .join("");

  app.innerHTML = `
    <header class="mb-4 flex items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        ${logoMarkup("h-9 w-9")}
        <div>
          <p class="font-display text-lg font-semibold tracking-tight">HideIt</p>
          <p class="max-w-[210px] truncate text-xs text-slate-500 dark:text-slate-400">${escapeHtml(hostname)}</p>
        </div>
      </div>
      <button id="open-settings" class="rounded-lg px-2 py-1 text-xs font-medium text-indigo hover:bg-indigo/10">Settings</button>
    </header>

    ${
      enabled
        ? ""
        : `<p class="mb-3 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">HideIt is turned off in Settings.</p>`
    }

    <button id="start-picker" class="mb-3 w-full rounded-2xl bg-indigo px-4 py-3 text-sm font-semibold text-white shadow-glow hover:bg-indigo-soft">
      Start Click-to-Hide
    </button>

    <div class="mb-3 grid grid-cols-3 gap-2">
      <div class="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
        <p class="text-[11px] uppercase tracking-wide text-slate-500">Hidden</p>
        <p class="font-display text-2xl font-semibold">${hiddenCount}</p>
      </div>
      <button id="undo" class="rounded-2xl border border-slate-200 bg-white p-3 text-left text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900" ${site.rules.length === 0 ? "disabled" : ""}>Undo last</button>
      <button id="show-all" class="rounded-2xl border border-slate-200 bg-white p-3 text-left text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900" ${site.rules.length === 0 ? "disabled" : ""}>${paused ? "Hide saved" : "Show all"}</button>
    </div>

    <div class="mb-2 flex items-center justify-between">
      <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Saved on this site</p>
      <p class="text-xs text-slate-600 dark:text-slate-300">${site.rules.length} rule${site.rules.length === 1 ? "" : "s"}</p>
    </div>
    <ul class="flex max-h-52 flex-col gap-2 overflow-auto pr-1">
      ${rules || `<li class="rounded-xl border border-dashed border-slate-300 p-4 text-center text-sm text-slate-500 dark:border-slate-700">Nothing hidden here yet. Start click-to-hide and pick a page element (iframe and shadow-DOM popups cannot be hidden).</li>`}
    </ul>
    <p class="mt-3 text-center text-[11px] text-slate-600 dark:text-slate-300">Shortcut: Alt + Shift + H</p>
  `;

  document.querySelector("#open-settings")?.addEventListener("click", () => chrome.runtime.openOptionsPage());
  document.querySelector("#start-picker")?.addEventListener("click", async () => {
    await send({ type: "START_PICKER" });
    window.close();
  });
  document.querySelector("#undo")?.addEventListener("click", async () => {
    await send({ type: "UNDO_LAST" });
    await refresh();
  });
  document.querySelector("#show-all")?.addEventListener("click", async () => {
    await send({ type: "TOGGLE_SHOW_ALL" });
    await refresh();
  });
  app.querySelectorAll<HTMLButtonElement>("[data-toggle]").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.toggle;
      if (!id) return;
      const rule = site.rules.find((item) => item.id === id);
      if (!rule) return;
      await updateRule(hostname, id, { enabled: !rule.enabled });
      await send({ type: "RULES_UPDATED" });
      await refresh();
    });
  });
  app.querySelectorAll<HTMLButtonElement>("[data-delete]").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.delete;
      if (!id) return;
      await deleteRule(hostname, id);
      await send({ type: "RULES_UPDATED" });
      await refresh();
    });
  });
}

async function refresh(): Promise<void> {
  const tab = await getActiveTab();
  tabId = tab?.id ?? null;
  const settings = await getSettings();
  stopWatchingTheme();
  applyTheme(settings.theme);
  stopWatchingTheme = watchSystemTheme(settings.theme, () => applyTheme(settings.theme));

  if (!tab?.url || !isWebUrl(tab.url)) {
    renderUnsupported();
    return;
  }

  hostname = new URL(tab.url).hostname;
  const [site, page] = await Promise.all([getSite(hostname), send({ type: "GET_PAGE_STATE" })]);
  render(site, page, settings.enabled);
}

chrome.storage.onChanged.addListener(() => {
  void refresh();
});

void refresh();
