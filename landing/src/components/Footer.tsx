import { billingIdentityLine } from "../config/billing";
import { Logo } from "./Logo";

export function Footer() {
  const identity = billingIdentityLine();

  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <Logo className="h-9 w-9" />
          <div>
            <p className="font-semibold tracking-tight text-ink">HideIt</p>
            <p className="text-sm text-zinc-500">Point. Click. Gone forever.</p>
            {identity ? <p className="mt-1 text-xs text-zinc-500">{identity}</p> : null}
          </div>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-zinc-500">
          <a href="#privacy" className="hover:text-ink">
            Privacy
          </a>
          <a href="/privacy" className="hover:text-ink">
            Full privacy policy
          </a>
          <a href="#install" className="hover:text-ink">
            Get HideIt
          </a>
        </div>
      </div>
    </footer>
  );
}
