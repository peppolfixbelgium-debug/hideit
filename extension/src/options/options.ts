import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "../shared/v5.css";
import {
  clearAllSites,
  clearSite,
  deleteRule,
  getSettings,
  getSites,
  setSettings,
} from "../shared/storage";
import { activateLicense, getProCheckoutUrl, isLiveLicensingConfigured } from "../shared/licensing";
import { applyTheme, watchSystemTheme } from "../shared/theme";
import type { SiteState, ThemePreference } from "../shared/types";

const root = document.querySelector<HTMLDivElement>("#app");
if (!root) throw new Error("HideIt settings root missing");
const app: HTMLDivElement = root;

let stopWatchingTheme: () => void = () => undefined;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function siteCard(site: SiteState): string {
  const rules = site.rules
    .map(
      (rule) => `
      <li class="rule" style="justify-content:space-between">
        <div class="min-w-0">
          <p class="lbl">${escapeHtml(rule.label)}</p>
          <p class="sel">${escapeHtml(rule.selector)}</p>
        </div>
        <button data-delete-rule="${site.hostname}::${rule.id}" class="del">Remove</button>
      </li>`,
    )
    .join("");

  return `
    <article class="card">
      <div class="mb-3 flex items-center justify-between gap-3">
        <div>
          <h3 style="font-weight:900">${escapeHtml(site.hostname)}</h3>
          <p class="mut" style="font-size:12px">${site.rules.length} saved item${site.rules.length === 1 ? "" : "s"}</p>
        </div>
        <button data-clear-site="${escapeHtml(site.hostname)}" class="ghost-btn" style="padding:7px 12px">Clear site</button>
      </div>
      <ul class="flex flex-col gap-2">${rules || `<li class="mut" style="font-size:14px">No saved items.</li>`}</ul>
    </article>
  `;
}

async function render(): Promise<void> {
  const [settings, sites] = await Promise.all([getSettings(), getSites()]);
  stopWatchingTheme();
  applyTheme(settings.theme);
  stopWatchingTheme = watchSystemTheme(settings.theme, () => applyTheme(settings.theme));

  const siteList = Object.values(sites).sort((a, b) => a.hostname.localeCompare(b.hostname));
  const checkoutUrl = getProCheckoutUrl();
  const liveLicensing = isLiveLicensingConfigured();

  app.innerHTML = `
    <header style="margin-bottom:28px">
      <span class="kick">THE WEB IS TOO LOUD</span>
      <h1 style="font-size:clamp(40px,7vw,72px);font-weight:900;text-transform:uppercase;letter-spacing:-.03em;line-height:.9;margin:14px 0 8px">Hide<b class="pink">It</b> Settings</h1>
      <p class="mut">Turn the web down. Hide rules stay on this device. License activation is the only network exception, after you click Activate.</p>
    </header>

    <section class="panel" style="margin-bottom:22px">
      <div class="flex items-center justify-between gap-4">
        <div>
          <h2 style="font-size:20px;font-weight:900;text-transform:uppercase;margin:0 0 6px">HideIt is ${settings.enabled ? "on" : "off"}</h2>
          <p class="mut" style="font-size:14px">Turn hiding off without deleting your saved choices.</p>
        </div>
        <button id="toggle-enabled" role="switch" aria-checked="${settings.enabled}" aria-label="Toggle HideIt" class="sw"></button>
      </div>
    </section>

    <section class="panel" style="margin-bottom:22px">
      <h2 class="mb-3 font-display text-lg font-semibold">Theme</h2>
      <div class="flex flex-wrap gap-2">
        ${(["system", "light", "dark"] as ThemePreference[])
          .map(
            (theme) => `
          <button data-theme="${theme}" aria-pressed="${settings.theme === theme}" class="theme-btn">${theme[0].toUpperCase()}${theme.slice(1)}</button>`,
          )
          .join("")}
      </div>
    </section>

    <section class="mb-6">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <h2 style="font-size:20px;font-weight:900;text-transform:uppercase;margin:0 0 6px">Saved sites</h2>
        <button id="clear-all" class="ghost-btn" style="padding:7px 12px">Clear all sites</button>
      </div>
      <div class="flex flex-col gap-3">
        ${siteList.map(siteCard).join("") || `<p class="empty">No sites saved yet.</p>`}
      </div>
    </section>

    <section class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <h2 style="font-size:20px;font-weight:900;text-transform:uppercase;margin:0 0 6px">HideIt Pro</h2>
        <span class="db-chip">${
          settings.proUnlocked ? "Unlocked" : liveLicensing ? "Pro" : "Coming soon"
        }</span>
      </div>
      <p class="mut" style="margin-bottom:14px;font-size:14px">Optional extras for people who want more control. Free HideIt stays fully useful without them.</p>
      ${
        checkoutUrl
          ? `<a href="${escapeHtml(checkoutUrl)}" target="_blank" rel="noreferrer" class="big-cta" style="display:inline-block;width:auto;text-decoration:none;margin-bottom:14px">Get Pro</a>`
          : ""
      }
      <div class="grid gap-3 md:grid-cols-2">
        <div class="card" style="font-size:14px">
          <span style="display:block;font-weight:900;margin-bottom:4px">Cloud sync</span>
          <span class="mut">Keep hide rules in step across your own devices.</span>
          <p class="pink" style="margin-top:10px;font-size:12px;font-weight:900;letter-spacing:2px;text-transform:uppercase">Coming soon</p>
        </div>
        <label class="card" style="font-size:14px">
          <span style="display:block;font-weight:900;margin-bottom:4px">Custom selectors</span>
          <span class="mut">Write your own page rules in a dedicated editor.</span>
          <textarea disabled style="margin-top:10px;height:64px;width:100%;font-family:ui-monospace,monospace;font-size:12px" placeholder="Available in Pro"></textarea>
        </label>
        <div class="card" style="font-size:14px">
          <span style="display:block;font-weight:900;margin-bottom:4px">Export / Import</span>
          <span class="mut">Save a backup of your hide rules as a file.</span>
          <div class="mt-3 flex gap-2">
            <button disabled class="ghost-btn" style="padding:7px 12px">Export</button>
            <button disabled class="ghost-btn" style="padding:7px 12px">Import</button>
          </div>
        </div>
        <div class="card" style="font-size:14px">
          <span style="display:block;font-weight:900;margin-bottom:4px">Site profiles</span>
          <span class="mut">Switch between Reading Mode and Work Mode on the same site.</span>
          <p class="pink" style="margin-top:10px;font-size:12px;font-weight:900;letter-spacing:2px;text-transform:uppercase">Coming soon</p>
        </div>
      </div>
      <form id="license-form" class="mt-4 flex flex-col gap-2 sm:flex-row">
        <input id="license-key" value="${escapeHtml(settings.licenseKey)}" style="flex:1" placeholder="License key" aria-label="License key" autocomplete="off" />
        <button class="big-cta" style="width:auto">Activate License</button>
      </form>
      <p id="license-status" role="status" aria-live="polite" class="mut" style="margin-top:8px;font-size:12px">${
        settings.proUnlocked
          ? "Pro is unlocked on this device."
          : "HideIt contacts the license service only after you click Activate License."
      }</p>
    </section>
  `;

  document.querySelector("#toggle-enabled")?.addEventListener("click", async () => {
    await setSettings({ enabled: !settings.enabled });
    await render();
  });

  app.querySelectorAll<HTMLButtonElement>("[data-theme]").forEach((button) => {
    button.addEventListener("click", async () => {
      await setSettings({ theme: button.dataset.theme as ThemePreference });
      await render();
    });
  });

  document.querySelector("#clear-all")?.addEventListener("click", async () => {
    if (!window.confirm("Clear saved hide rules for every site? This cannot be undone.")) return;
    await clearAllSites();
    await render();
  });

  app.querySelectorAll<HTMLButtonElement>("[data-clear-site]").forEach((button) => {
    button.addEventListener("click", async () => {
      const hostname = button.dataset.clearSite;
      if (!hostname) return;
      if (!window.confirm(`Clear saved hide rules for ${hostname}? This cannot be undone.`)) return;
      await clearSite(hostname);
      await render();
    });
  });

  app.querySelectorAll<HTMLButtonElement>("[data-delete-rule]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.dataset.deleteRule;
      if (!value) return;
      const [hostname, ruleId] = value.split("::");
      if (!hostname || !ruleId) return;
      await deleteRule(hostname, ruleId);
      await render();
    });
  });

  document.querySelector("#license-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = document.querySelector<HTMLInputElement>("#license-key");
    const status = document.querySelector("#license-status");
    const button = document.querySelector<HTMLButtonElement>("#license-form button");
    const key = input?.value.trim() ?? "";
    if (button) button.disabled = true;
    if (status) status.textContent = "Checking your license…";
    const result = await activateLicense(key);
    await setSettings({
      licenseKey: result.key,
      proUnlocked: result.ok,
      licenseInstanceId: result.instanceId,
    });
    if (button) button.disabled = false;
    if (status) status.textContent = result.message;
  });
}

chrome.storage.onChanged.addListener(() => {
  void render();
});

void render();
