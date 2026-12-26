/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CHROME_STORE_URL?: string;
  readonly VITE_PRO_CHECKOUT_URL?: string;
  readonly VITE_COMPANY_NAME?: string;
  readonly VITE_VAT_NUMBER?: string;
  readonly VITE_BILLING_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
