import { useState } from "react";
import { billing, hasChromeStoreUrl } from "../config/billing";
import { Logo } from "./Logo";

const links = [
  { href: "#playground", label: "Playground" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#privacy", label: "Privacy" },
  { href: "#pricing", label: "Pricing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-alabaster/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3.5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <Logo className="h-9 w-9" />
          <span className="text-[15px] font-semibold tracking-tight text-ink">HideIt</span>
        </a>
        <nav className="hidden items-center gap-8 text-[13px] font-medium tracking-wide text-zinc-500 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={hasChromeStoreUrl() ? billing.chromeStoreUrl : "#install"}
            className="rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white shadow-lift transition hover:bg-zinc-800"
          >
            Add to Chrome
          </a>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-ink md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1">
              <span className="block h-px w-4 bg-ink" />
              <span className="block h-px w-4 bg-ink" />
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <nav className="flex flex-col gap-3 border-t border-zinc-200 px-4 py-4 text-sm text-zinc-600 md:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
