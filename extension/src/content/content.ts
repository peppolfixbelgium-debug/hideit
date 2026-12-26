import { applyHideRules, watchStyleIntegrity } from "./hide";
import { ElementPicker } from "./picker";
import { addRule, createRuleId, deleteRule, getSettings, getSite, setSitePaused } from "../shared/storage";
import type { HideItMessage, PageState } from "../shared/types";

const hostname = location.hostname;
let lastRuleId: string | null = null;
let picking = false;

const picker = new ElementPicker({
  onPick: async ({ selector, label }) => {
    picking = false;
    const settings = await getSettings();
    if (!settings.enabled) return;
    const rule = {
      id: createRuleId(),
      selector,
      label,
      enabled: true,
      createdAt: Date.now(),
    };
    await addRule(hostname, rule);
    lastRuleId = rule.id;
    await refresh();
    picker.showToast("Hidden on this site", "Undo", () => {
      void undoLast();
    });
  },
  onCancel: () => {
    picking = false;
  },
});

let styleObserver: MutationObserver | null = null;

async function refresh(): Promise<void> {
  const [settings, site] = await Promise.all([getSettings(), getSite(hostname)]);
  const hasActiveRules = applyHideRules(site.rules, site.paused, settings.enabled);
  if (hasActiveRules && !styleObserver) {
    styleObserver = watchStyleIntegrity(() => void refresh());
  } else if (!hasActiveRules && styleObserver) {
    styleObserver.disconnect();
    styleObserver = null;
  }
}

async function undoLast(): Promise<void> {
  const site = await getSite(hostname);
  const targetId = lastRuleId ?? site.rules[0]?.id;
  if (!targetId) return;
  await deleteRule(hostname, targetId);
  lastRuleId = null;
  await refresh();
}

async function toggleShowAll(): Promise<void> {
  const site = await getSite(hostname);
  await setSitePaused(hostname, !site.paused);
  await refresh();
}

async function pageState(): Promise<PageState> {
  const [settings, site] = await Promise.all([getSettings(), getSite(hostname)]);
  return {
    hostname,
    picking,
    hiddenCount: site.paused ? 0 : site.rules.filter((rule) => rule.enabled).length,
    paused: site.paused,
    enabled: settings.enabled,
    canUndo: Boolean(lastRuleId ?? site.rules[0]),
  };
}

async function startPicker(): Promise<void> {
  const settings = await getSettings();
  if (!settings.enabled) return;
  picking = true;
  picker.start();
}

function stopPicker(): void {
  picking = false;
  picker.stop();
}

chrome.runtime.onMessage.addListener((message: HideItMessage, _sender, sendResponse) => {
  const handle = async () => {
    switch (message.type) {
      case "START_PICKER":
        await startPicker();
        return pageState();
      case "TOGGLE_PICKER":
        if (picking) stopPicker();
        else await startPicker();
        return pageState();
      case "STOP_PICKER":
        stopPicker();
        return pageState();
      case "UNDO_LAST":
        await undoLast();
        return pageState();
      case "TOGGLE_SHOW_ALL":
        await toggleShowAll();
        return pageState();
      case "GET_PAGE_STATE":
      case "RULES_UPDATED":
        await refresh();
        return pageState();
      default:
        return pageState();
    }
  };

  void handle().then(sendResponse);
  return true;
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  if (changes.settings || changes.sites) {
    void refresh();
  }
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    void refresh();
  });
}

void refresh();
