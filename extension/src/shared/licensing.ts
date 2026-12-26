const LEMON_ACTIVATE_URL = "https://api.lemonsqueezy.com/v1/licenses/activate";
const LEMON_VALIDATE_URL = "https://api.lemonsqueezy.com/v1/licenses/validate";
const LEMON_HOST_PERMISSION = "https://api.lemonsqueezy.com/*";
const DEMO_KEY = /^HIDEIT-PRO-[A-Z0-9]{8}$/;

export interface LicenseActivationResult {
  ok: boolean;
  liveVerified: boolean;
  key: string;
  instanceId: string;
  message: string;
}

interface LemonLicenseResponse {
  activated?: boolean;
  valid?: boolean;
  error?: string | null;
  instance?: { id?: string };
  meta?: { store_id?: number | string };
}

function readEnv(value: string | undefined): string {
  return value?.trim() ?? "";
}

export function getLemonSqueezyStoreId(): string {
  return readEnv(import.meta.env.VITE_LEMONSQUEEZY_STORE_ID);
}

export function getProCheckoutUrl(): string {
  return readEnv(import.meta.env.VITE_PRO_CHECKOUT_URL);
}

export function isLiveLicensingConfigured(): boolean {
  return getLemonSqueezyStoreId().length > 0;
}

export function checkOfflineLicense(input: string): LicenseActivationResult {
  const key = input.trim();
  if (!key) {
    return {
      ok: false,
      liveVerified: false,
      key,
      instanceId: "",
      message: "Enter your license key.",
    };
  }

  if (!DEMO_KEY.test(key)) {
    return {
      ok: false,
      liveVerified: false,
      key,
      instanceId: "",
      message: "That key could not be activated. Pro remains locked.",
    };
  }

  return {
    ok: true,
    liveVerified: false,
    key,
    instanceId: "",
    message: "Demo key saved on this device. Live license activation is not configured in this build.",
  };
}

async function ensureLicenseHostPermission(): Promise<boolean> {
  const granted = await chrome.permissions.contains({
    origins: [LEMON_HOST_PERMISSION],
  });
  if (granted) return true;
  return chrome.permissions.request({ origins: [LEMON_HOST_PERMISSION] });
}

async function postLicense(url: string, body: Record<string, string>): Promise<LemonLicenseResponse> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(body),
  });

  const payload = (await response.json()) as LemonLicenseResponse;
  if (!response.ok && !payload.error) {
    throw new Error("The license service could not be reached.");
  }
  return payload;
}

function storeMatches(payload: LemonLicenseResponse): boolean {
  const expected = getLemonSqueezyStoreId();
  const actual = payload.meta?.store_id;
  if (!expected || actual === undefined || actual === null) return true;
  return String(actual) === expected;
}

export async function activateLicense(rawKey: string): Promise<LicenseActivationResult> {
  const key = rawKey.trim();
  if (!key) {
    return {
      ok: false,
      liveVerified: false,
      key,
      instanceId: "",
      message: "Enter your license key.",
    };
  }

  if (!isLiveLicensingConfigured()) {
    return checkOfflineLicense(key);
  }

  const allowed = await ensureLicenseHostPermission();
  if (!allowed) {
    return {
      ok: false,
      liveVerified: false,
      key,
      instanceId: "",
      message: "License activation needs permission to contact the license service.",
    };
  }

  try {
    const activated = await postLicense(LEMON_ACTIVATE_URL, {
      license_key: key,
      instance_name: "HideIt",
    });

    if (activated.error || activated.activated === false) {
      const validated = await postLicense(LEMON_VALIDATE_URL, {
        license_key: key,
      });
      if (validated.error || validated.valid === false || !storeMatches(validated)) {
        return {
          ok: false,
          liveVerified: false,
          key,
          instanceId: "",
          message: activated.error || validated.error || "This license key could not be activated.",
        };
      }
      return {
        ok: true,
        liveVerified: true,
        key,
        instanceId: validated.instance?.id ?? "",
        message: "License activated. Pro is unlocked on this device.",
      };
    }

    if (!storeMatches(activated)) {
      return {
        ok: false,
        liveVerified: false,
        key,
        instanceId: "",
        message: "This license key is not valid for HideIt.",
      };
    }

    return {
      ok: true,
      liveVerified: true,
      key,
      instanceId: activated.instance?.id ?? "",
      message: "License activated. Pro is unlocked on this device.",
    };
  } catch (error) {
    return {
      ok: false,
      liveVerified: false,
      key,
      instanceId: "",
      message: error instanceof Error ? error.message : "The license service could not be reached.",
    };
  }
}
