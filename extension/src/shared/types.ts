export type ThemePreference = "system" | "light" | "dark";

export interface HideRule {
  id: string;
  selector: string;
  label: string;
  enabled: boolean;
  createdAt: number;
}

export interface SiteState {
  hostname: string;
  paused: boolean;
  rules: HideRule[];
}

export interface Settings {
  enabled: boolean;
  theme: ThemePreference;
  licenseKey: string;
  proUnlocked: boolean;
  licenseInstanceId: string;
}

export interface StorageShape {
  settings: Settings;
  sites: Record<string, SiteState>;
}

export const DEFAULT_SETTINGS: Settings = {
  enabled: true,
  theme: "system",
  licenseKey: "",
  proUnlocked: false,
  licenseInstanceId: "",
};

export type HideItMessage =
  | { type: "START_PICKER" }
  | { type: "TOGGLE_PICKER" }
  | { type: "STOP_PICKER" }
  | { type: "UNDO_LAST" }
  | { type: "TOGGLE_SHOW_ALL" }
  | { type: "GET_PAGE_STATE" }
  | { type: "RULES_UPDATED" };

export interface PageState {
  hostname: string;
  picking: boolean;
  hiddenCount: number;
  paused: boolean;
  enabled: boolean;
  canUndo: boolean;
}
