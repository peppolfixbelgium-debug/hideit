import { billingIdentityLine } from "../config/billing";
import { Logo } from "./Logo";

export function Footer() {
  const identity = billingIdentityLine();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex items-center gap-3">
          <Logo className="h-9 w-9" />
          <div>
            <p className="font-display font-semibold">HideIt</p>
            <p className="text-sm text-slate-500">Hide the clutter. Keep the page.</p>
            {identity ? <p className="mt-1 text-xs text-slate-500">{identity}</p> : null}
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
          <a href="#privacy" className="hover:text-midnight">
            Privacy
          </a>
          <a href="/privacy" className="hover:text-midnight">
            Full privacy policy
          </a>
          <a href="#install" className="hover:text-midnight">
            Install
          </a>
        </div>
      </div>
    </footer>
  );
}
