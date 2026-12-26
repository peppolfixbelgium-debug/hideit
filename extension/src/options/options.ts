import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/jetbrains-mono/400.css";
import { logoMarkup } from "../shared/logo";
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
      <li class="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800">
        <div class="min-w-0">
          <p class="text-sm leading-5">${escapeHtml(rule.label)}</p>
          <p class="truncate font-mono text-[11px] text-slate-500">${escapeHtml(rule.selector)}</p>
        </div>
        <button data-delete-rule="${site.hostname}::${rule.id}" class="text-xs text-slate-500 hover:text-rose-500">Remove</button>
      </li>`,
    )
    .join("");

  return `
    <article class="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
      <div class="mb-3 flex items-center justify-between gap-3">
        <div>
          <h3 class="font-medium">${escapeHtml(site.hostname)}</h3>
          <p class="text-xs text-slate-500">${site.rules.length} saved item${site.rules.length === 1 ? "" : "s"}</p>
        </div>
        <button data-clear-site="${escapeHtml(site.hostname)}" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs dark:border-slate-700">Clear site</button>
      </div>
      <ul class="flex flex-col gap-2">${rules || `<li class="text-sm text-slate-500">No saved items.</li>`}</ul>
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
    <header class="mb-8 flex items-center gap-3">
      ${logoMarkup("h-11 w-11")}
      <div>
        <h1 class="font-display text-3xl font-semibold tracking-tight">HideIt Settings</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400">Hide rules stay on this device. License activation is the only network exception, after you click Activate.</p>
      </div>
    </header>

    <section class="mb-6 rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <div class="flex items-center justify-between gap-4">
        <div>
          <h2 class="font-display text-lg font-semibold">HideIt is ${settings.enabled ? "on" : "off"}</h2>
          <p class="text-sm text-slate-500">Turn hiding off without deleting your saved choices.</p>
        </div>
        <button id="toggle-enabled" role="switch" aria-checked="${settings.enabled}" aria-label="Toggle HideIt" class="h-7 w-12 shrink-0 rounded-full ${settings.enabled ? "bg-emerald" : "bg-slate-300 dark:bg-slate-600"}">
          <span class="block h-6 w-6 rounded-full bg-white transition ${settings.enabled ? "translate-x-5" : "translate-x-0.5"}"></span>
        </button>
      </div>
    </section>

    <section class="mb-6 rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <h2 class="mb-3 font-display text-lg font-semibold">Theme</h2>
      <div class="flex flex-wrap gap-2">
        ${(["system", "light", "dark"] as ThemePreference[])
          .map(
            (theme) => `
          <button data-theme="${theme}" aria-pressed="${settings.theme === theme}" class="rounded-full px-4 py-2 text-sm ${
            settings.theme === theme ? "bg-indigo text-white" : "border border-slate-200 dark:border-slate-700"
          }">${theme[0].toUpperCase()}${theme.slice(1)}</button>`,
          )
          .join("")}
      </div>
    </section>

    <section class="mb-6">
      <div class="mb-3 flex items-center justify-between">
        <h2 class="font-display text-lg font-semibold">Saved sites</h2>
        <button id="clear-all" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs dark:border-slate-700">Clear all sites</button>
      </div>
      <div class="flex flex-col gap-3">
        ${siteList.map(siteCard).join("") || `<p class="rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-500 dark:border-slate-700">No sites saved yet.</p>`}
      </div>
    </section>

    <section class="rounded-3xl border border-indigo/30 bg-gradient-to-br from-indigo/10 to-emerald/10 p-5">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="font-display text-lg font-semibold">HideIt Pro</h2>
        <span class="rounded-full bg-indigo px-3 py-1 text-xs font-semibold text-white">${
          settings.proUnlocked ? "Unlocked" : liveLicensing ? "Pro" : "Coming soon"
        }</span>
      </div>
      <p class="mb-4 text-sm text-slate-600 dark:text-slate-300">Optional extras for people who want more control. Free HideIt stays fully useful without them.</p>
      ${
        checkoutUrl
          ? `<a href="${escapeHtml(checkoutUrl)}" target="_blank" rel="noreferrer" class="mb-4 inline-flex rounded-xl bg-indigo px-4 py-2 text-sm font-semibold text-white">Get Pro</a>`
          : ""
      }
      <div class="grid gap-3 md:grid-cols-2">
        <div class="rounded-2xl bg-white/80 p-4 text-sm dark:bg-slate-900/70">
          <span class="mb-1 block font-medium">Cloud sync</span>
          <span class="text-slate-500">Keep hide rules in step across your own devices.</span>
          <p class="mt-3 text-xs font-semibold uppercase tracking-wide text-indigo">Coming soon</p>
        </div>
        <label class="rounded-2xl bg-white/80 p-4 text-sm dark:bg-slate-900/70">
          <span class="mb-1 block font-medium">Custom selectors</span>
          <span class="text-slate-500">Write your own page rules in a dedicated editor.</span>
          <textarea disabled class="mt-3 h-16 w-full rounded-xl border border-slate-200 bg-slate-50 p-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-800" placeholder="Available in Pro"></textarea>
        </label>
        <div class="rounded-2xl bg-white/80 p-4 text-sm dark:bg-slate-900/70">
          <span class="mb-1 block font-medium">Export / Import</span>
          <span class="text-slate-500">Save a backup of your hide rules as a file.</span>
          <div class="mt-3 flex gap-2">
            <button disabled class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs opacity-60">Export</button>
            <button disabled class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs opacity-60">Import</button>
          </div>
        </div>
        <div class="rounded-2xl bg-white/80 p-4 text-sm dark:bg-slate-900/70">
          <span class="mb-1 block font-medium">Site profiles</span>
          <span class="text-slate-500">Switch between Reading Mode and Work Mode on the same site.</span>
          <p class="mt-3 text-xs font-semibold uppercase tracking-wide text-indigo">Coming soon</p>
        </div>
      </div>
      <form id="license-form" class="mt-4 flex flex-col gap-2 sm:flex-row">
        <input id="license-key" value="${escapeHtml(settings.licenseKey)}" class="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900" placeholder="License key" aria-label="License key" autocomplete="off" />
        <button class="rounded-xl bg-midnight px-4 py-2 text-sm font-semibold text-white dark:bg-indigo">Activate License</button>
      </form>
      <p id="license-status" role="status" aria-live="polite" class="mt-2 text-xs text-slate-600 dark:text-slate-300">${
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
