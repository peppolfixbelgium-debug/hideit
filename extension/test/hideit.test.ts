import assert from "node:assert/strict";
import test from "node:test";

// Minimal DOM/chrome fakes installed before importing modules under test.
const storageData: Record<string, unknown> = {};
(globalThis as any).chrome = {
  storage: {
    local: {
      get: async (key: string) => ({ [key]: storageData[key] }),
      set: async (items: Record<string, unknown>) => Object.assign(storageData, items),
    },
  },
};
(globalThis as any).document = {
  querySelector: (selector: string) => {
    if (selector.includes("!!")) throw new Error("bad selector");
    return {};
  },
  querySelectorAll: () => [{}],
};
(globalThis as any).Node = { ELEMENT_NODE: 1 };

const licensing = await import("../src/shared/licensing.js");
const hide = await import("../src/content/hide.js");
const selector = await import("../src/content/selector.js");
const storage = await import("../src/shared/storage.js");

test("demo key does not unlock outside explicit dev mode", () => {
  assert.equal(licensing.checkOfflineLicense("HIDEIT-PRO-ABCD1234", false).ok, false);
  assert.equal(licensing.checkOfflineLicense("HIDEIT-PRO-ABCD1234", true).ok, true);
  assert.equal(licensing.checkOfflineLicense("nope", true).ok, false);
});

test("store match fails closed when store id missing or mismatched", () => {
  assert.equal(licensing.storeMatches({ meta: {} }, "123"), false);
  assert.equal(licensing.storeMatches({ meta: { store_id: 999 } }, "123"), false);
  assert.equal(licensing.storeMatches({ meta: { store_id: 123 } }, ""), false);
  assert.equal(licensing.storeMatches({ meta: { store_id: 123 } }, "123"), true);
});

test("hide css only includes enabled safe selectors and respects pause/off", () => {
  const rules = [
    { id: "1", selector: ".banner", label: "div.banner", enabled: true, createdAt: 1 },
    { id: "2", selector: ".off", label: "div.off", enabled: false, createdAt: 1 },
    { id: "3", selector: ".x{display:block}", label: "bad", enabled: true, createdAt: 1 },
  ];
  assert.equal(hide.buildHideCss(rules, false, true), ".banner{display:none!important;}");
  assert.equal(hide.buildHideCss(rules, true, true), "");
  assert.equal(hide.buildHideCss(rules, false, false), "");
  assert.equal(hide.sanitizeSelector("a;b"), null);
});

test("label stores no page text", () => {
  const el: any = {
    tagName: "DIV",
    id: "promo",
    classList: ["banner"],
    textContent: "Secret bank balance 12345",
  };
  const label = selector.describeElement(el);
  assert.equal(label, "div#promo.banner");
  assert.ok(!label.includes("Secret"));
});

test("storage add/update/delete/clear round-trip", async () => {
  await storage.clearAllSites();
  const rule = { id: "r1", selector: ".banner", label: "div.banner", enabled: true, createdAt: 1 };
  await storage.addRule("example.com", rule);
  assert.equal((await storage.getSite("example.com")).rules.length, 1);
  await storage.updateRule("example.com", "r1", { enabled: false });
  assert.equal((await storage.getSite("example.com")).rules[0].enabled, false);
  await storage.deleteRule("example.com", "r1");
  assert.equal((await storage.getSite("example.com")).rules.length, 0);
  await storage.addRule("example.com", rule);
  await storage.clearSite("example.com");
  assert.deepEqual(await storage.getSites(), {});
});
