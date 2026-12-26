import type { HideItMessage } from "../shared/types";

async function sendToActiveTab(message: HideItMessage): Promise<void> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  try {
    await chrome.tabs.sendMessage(tab.id, message);
  } catch {
    if (!tab.url || !(tab.url.startsWith("http://") || tab.url.startsWith("https://"))) return;
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"],
    });
    await chrome.tabs.sendMessage(tab.id, message);
  }
}

chrome.commands.onCommand.addListener((command) => {
  if (command === "toggle-picker") {
    void sendToActiveTab({ type: "TOGGLE_PICKER" });
  }
});

chrome.runtime.onInstalled.addListener(() => {
  void chrome.storage.local.get(["settings", "sites"]).then((data) => {
    if (!data.settings) {
      void chrome.storage.local.set({
        settings: {
          enabled: true,
          theme: "system",
          licenseKey: "",
          proUnlocked: false,
          licenseInstanceId: "",
        },
      });
    }
    if (!data.sites) {
      void chrome.storage.local.set({ sites: {} });
    }
  });
});
