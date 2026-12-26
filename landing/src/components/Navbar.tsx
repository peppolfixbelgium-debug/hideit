import { billing, hasChromeStoreUrl } from "../config/billing";
import { Logo } from "./Logo";

const links = [
  { href: "#features", label: "Features" },
  { href: "#privacy", label: "Privacy" },
  { href: "#pricing", label: "Pricing" },
  { href: "#install", label: "Install" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-midnight/90 text-mist backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <Logo className="h-9 w-9" />
          <span className="font-display text-lg font-semibold tracking-tight">HideIt</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={hasChromeStoreUrl() ? billing.chromeStoreUrl : "#install"}
          className="rounded-full bg-indigo px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-soft"
        >
          {hasChromeStoreUrl() ? "Add to Chrome" : "Get HideIt"}
        </a>
      </div>
    </header>
  );
}
