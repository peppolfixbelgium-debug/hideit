import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "../shared/v5.css";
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
    <header class="mb-4">
      <p class="logo-text">Hide<b>It</b><span class="logo-tag">POPUP</span></p>
      <p class="host">Turn the web down</p>
    </header>
    <div class="panel" style="font-size:14px;line-height:1.6">
      Open a regular website to mute the noise. HideIt remembers your choices the next time you visit.
    </div>
    <button id="open-settings" class="ghost-btn" style="margin-top:16px;width:100%">Settings</button>
  `;
  document.querySelector("#open-settings")?.addEventListener("click", () => chrome.runtime.openOptionsPage());
}

function render(site: SiteState, page: PageState | null, enabled: boolean): void {
  const hiddenCount = page?.hiddenCount ?? site.rules.filter((rule) => rule.enabled).length;
  const paused = page?.paused ?? site.paused;
  const rules = site.rules
    .map(
      (rule) => `
      <li class="rule">
        <button data-toggle="${rule.id}" class="sw" role="switch" aria-checked="${rule.enabled && !paused}" aria-label="Toggle rule ${escapeHtml(rule.label)}"></button>
        <div style="min-width:0;flex:1">
          <p class="lbl">${escapeHtml(rule.label)}</p>
          <p class="sel">${escapeHtml(rule.selector)}</p>
        </div>
        <button data-delete="${rule.id}" class="del">Delete</button>
      </li>`,
    )
    .join("");

  app.innerHTML = `
    <header style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px">
      <div>
        <p class="logo-text">Hide<b>It</b><span class="logo-tag">POPUP</span></p>
        <p class="host">${escapeHtml(hostname)}</p>
      </div>
      <button id="open-settings" class="settings-btn">Settings</button>
    </header>
    ${enabled ? "" : `<p class="warn">HideIt is turned off in Settings.</p>`}
    <button id="start-picker" class="big-cta">Pick an element</button>
    <div class="stats">
      <div class="stat"><p class="lbl">Muted</p><p class="num">${hiddenCount}</p></div>
      <button id="undo" class="stat act" ${site.rules.length === 0 ? "disabled" : ""}>Undo last</button>
      <button id="show-all" class="stat act" ${site.rules.length === 0 ? "disabled" : ""}>${paused ? "Hide saved" : "Show all"}</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <p class="sec-title">Muted on this site</p>
      <span class="db-chip">${site.rules.length} rule${site.rules.length === 1 ? "" : "s"}</span>
    </div>
    <ul style="display:flex;flex-direction:column;gap:8px;max-height:208px;overflow:auto;padding-right:4px;list-style:none;margin:0">
      ${rules || `<li class="empty">Nothing muted here yet. Pick an element and turn it down. (iframe and shadow-DOM popups cannot be hidden.)</li>`}
    </ul>
    <p class="mut" style="margin-top:12px;text-align:center;font-size:11px;font-weight:700">Shortcut: Alt + Shift + H</p>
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
