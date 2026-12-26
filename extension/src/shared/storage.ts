import {
  DEFAULT_SETTINGS,
  type HideRule,
  type Settings,
  type SiteState,
  type StorageShape,
} from "./types.js";

const SETTINGS_KEY = "settings";
const SITES_KEY = "sites";

function emptySite(hostname: string): SiteState {
  return { hostname, paused: false, rules: [] };
}

export async function getSettings(): Promise<Settings> {
  const data = await chrome.storage.local.get(SETTINGS_KEY);
  return { ...DEFAULT_SETTINGS, ...(data[SETTINGS_KEY] as Partial<Settings> | undefined) };
}

export async function setSettings(patch: Partial<Settings>): Promise<Settings> {
  const next = { ...(await getSettings()), ...patch };
  await chrome.storage.local.set({ [SETTINGS_KEY]: next });
  return next;
}

export async function getSites(): Promise<Record<string, SiteState>> {
  const data = await chrome.storage.local.get(SITES_KEY);
  return (data[SITES_KEY] as Record<string, SiteState> | undefined) ?? {};
}

export async function getSite(hostname: string): Promise<SiteState> {
  const sites = await getSites();
  return sites[hostname] ?? emptySite(hostname);
}

export async function saveSite(site: SiteState): Promise<void> {
  const sites = await getSites();
  if (site.rules.length === 0 && !site.paused) {
    delete sites[site.hostname];
  } else {
    sites[site.hostname] = site;
  }
  await chrome.storage.local.set({ [SITES_KEY]: sites });
}

export async function addRule(hostname: string, rule: HideRule): Promise<SiteState> {
  const site = await getSite(hostname);
  const existing = site.rules.find((item) => item.selector === rule.selector);
  if (existing) {
    existing.enabled = true;
    existing.label = rule.label;
  } else {
    site.rules.unshift(rule);
  }
  site.paused = false;
  await saveSite(site);
  return site;
}

export async function updateRule(
  hostname: string,
  ruleId: string,
  patch: Partial<HideRule>,
): Promise<SiteState> {
  const site = await getSite(hostname);
  site.rules = site.rules.map((rule) => (rule.id === ruleId ? { ...rule, ...patch } : rule));
  await saveSite(site);
  return site;
}

export async function deleteRule(hostname: string, ruleId: string): Promise<SiteState> {
  const site = await getSite(hostname);
  site.rules = site.rules.filter((rule) => rule.id !== ruleId);
  await saveSite(site);
  return site;
}

export async function setSitePaused(hostname: string, paused: boolean): Promise<SiteState> {
  const site = await getSite(hostname);
  site.paused = paused;
  await saveSite(site);
  return site;
}

export async function clearSite(hostname: string): Promise<void> {
  const sites = await getSites();
  delete sites[hostname];
  await chrome.storage.local.set({ [SITES_KEY]: sites });
}

export async function clearAllSites(): Promise<void> {
  await chrome.storage.local.set({ [SITES_KEY]: {} });
}

export async function getStorageSnapshot(): Promise<StorageShape> {
  return {
    settings: await getSettings(),
    sites: await getSites(),
  };
}

export function createRuleId(): string {
  return `rule_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
