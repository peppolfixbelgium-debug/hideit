function readEnv(value: string | undefined): string {
  return value?.trim() ?? "";
}

export const billing = {
  chromeStoreUrl: readEnv(import.meta.env.VITE_CHROME_STORE_URL),
  proCheckoutUrl: readEnv(import.meta.env.VITE_PRO_CHECKOUT_URL),
  companyName: readEnv(import.meta.env.VITE_COMPANY_NAME),
  vatNumber: readEnv(import.meta.env.VITE_VAT_NUMBER),
  billingEmail: readEnv(import.meta.env.VITE_BILLING_EMAIL),
};

export function hasChromeStoreUrl(): boolean {
  return billing.chromeStoreUrl.length > 0;
}

export function hasProCheckoutUrl(): boolean {
  return billing.proCheckoutUrl.length > 0;
}

export function billingIdentityLine(): string | null {
  const parts: string[] = [];
  if (billing.companyName) parts.push(`Operated by ${billing.companyName}`);
  if (billing.vatNumber) parts.push(`VAT ${billing.vatNumber}`);
  if (billing.billingEmail) parts.push(billing.billingEmail);
  return parts.length > 0 ? parts.join(" · ") : null;
}
