import { Footer } from "./components/Footer";
import { HeroDemo } from "./components/HeroDemo";
import { Logo } from "./components/Logo";
import { Navbar } from "./components/Navbar";
import { billing, hasChromeStoreUrl, hasProCheckoutUrl } from "./config/billing";

const GITHUB_URL = "https://github.com/peppolfixbelgium-debug/hideit";

function StoreCta({ className }: { className: string }) {
  if (hasChromeStoreUrl()) {
    return (
      <a href={billing.chromeStoreUrl} className={className}>
        Add to Chrome
      </a>
    );
  }

  return (
    <a href="#install" className={className}>
      Get HideIt for Chrome
    </a>
  );
}

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-mist">
      <Navbar />

      <section className="relative overflow-hidden bg-midnight text-mist">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.28),transparent_36%),radial-gradient(circle_at_20%_80%,rgba(16,185,129,0.16),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-6 md:py-24">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-indigo/40 bg-indigo/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-soft">
              Saved element hider
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Hide the clutter.
              <span className="block text-indigo-soft">Keep the page.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
              Click a banner, sidebar, or page popup and HideIt tucks it away. When you return, saved rules re-apply if the page structure still matches — without uploading your choices.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <StoreCta className="rounded-full bg-indigo px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-soft" />
              <a
                href="#features"
                className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5"
              >
                See how it works
              </a>
            </div>
            <p className="mt-6 text-sm text-slate-300">Try the live preview. No install needed.</p>
          </div>
          <HeroDemo />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2 md:px-6">
        <article className="rounded-[28px] border border-slate-200 bg-white p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo">The problem</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">The web keeps shouting</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Sticky offers, surprise newsletters, recycled “recommended” columns, and trending
            boxes sit on top of the story you came to read. Closing them once rarely helps. They
            return on the next visit.
          </p>
        </article>
        <article className="rounded-[28px] bg-midnight p-8 text-mist">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">The HideIt way</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">Point, click, and keep reading</h2>
          <p className="mt-4 leading-7 text-slate-300">
            HideIt lets you choose what disappears. Those choices stay on your device and come
            back automatically when you reopen the same site. Undo is always one click away.
          </p>
        </article>
      </section>

      <section id="privacy" className="scroll-mt-32 bg-white py-16 md:scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo">Privacy first</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold md:text-4xl">
            Your cleaner web stays on your computer
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Local rules", "Hide rules live on your device and are not uploaded. Optional Pro license activation contacts the license service only after you click Activate."],
              ["Zero tracking", "No analytics, no ads profile, and no quiet background reporting."],
              ["Broad access, explained", "HideIt runs on http/https pages so saved rules can re-apply automatically. It does not collect browsing history or upload page content."],
              ["Open-source core", "The core product can be inspected. You do not have to take our word for it."],
            ].map(([title, body]) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-mist p-5">
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-32 py-16 md:scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo">Features</p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">Made for everyday browsing</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Click-to-hide", "Turn on picker mode, hover until the right block lights up, then click to hide it."],
              ["Per-site memory", "Each website keeps its own list, so a news layout stays separate from a shop."],
              ["Undo and restore", "Changed your mind? Undo the last hide, or show everything again in one click."],
              ["Dark mode", "The HideIt controls follow your system theme, or you can pick light or dark."],
              ["Quiet by default", "With no saved rules for a site, HideIt does not watch the page for changes."],
              ["Keyboard shortcut", "Toggle click-to-hide with Alt + Shift + H when you want to keep your hands on the keys."],
            ].map(([title, body]) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6">
                <div className="mb-4 h-10 w-10 rounded-2xl bg-indigo/10" />
                <h3 className="font-display text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-32 bg-white py-16 md:scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo">Pricing</p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">Free core, with optional Pro later</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="rounded-[28px] border border-slate-200 bg-mist p-8">
              <p className="text-sm font-semibold text-emerald">Free</p>
              <h3 className="mt-2 font-display text-3xl font-semibold">$0</h3>
              <p className="mt-2 text-sm text-slate-600">Everything you need to clean up everyday pages.</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li>Click-to-hide on regular http/https pages (not browser pages, iframes, or shadow-DOM popups)</li>
                <li>Saved hide choices for each site</li>
                <li>Undo, show all, and per-site lists</li>
                <li>Dark, light, or system theme</li>
                <li>Local rule storage</li>
              </ul>
            </article>
            <article className="rounded-[28px] bg-midnight p-8 text-mist">
              <p className="text-sm font-semibold text-indigo-soft">
                {hasProCheckoutUrl() ? "Pro" : "Pro · Coming soon"}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold">Optional extras</h3>
              <p className="mt-2 text-sm text-slate-300">For people who want more control later. Strictly opt-in.</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li>Cloud sync across your own devices</li>
                <li>Custom selectors for precise page rules</li>
                <li>Export and import your hide rules</li>
                <li>Site profiles such as Reading Mode and Work Mode</li>
                <li>Simple license key unlock</li>
              </ul>
              {hasProCheckoutUrl() ? (
                <a
                  href={billing.proCheckoutUrl}
                  className="mt-6 inline-flex rounded-full bg-indigo px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-soft"
                >
                  Get Pro
                </a>
              ) : (
                <p className="mt-6 text-sm text-slate-300">Pro launching soon</p>
              )}
            </article>
          </div>
        </div>
      </section>

      <section id="install" className="scroll-mt-32 py-16 md:scroll-mt-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 text-center shadow-card">
            <Logo className="mx-auto h-14 w-14" />
            <h2 className="mt-4 font-display text-3xl font-semibold">Get HideIt for Chrome</h2>
            <p className="mt-3 text-slate-600">
              Hide banners, page popups, and sidebars with a click. Your choices stay on your device.
            </p>
            <span className="mt-5 inline-flex rounded-full bg-indigo/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo">
              {hasChromeStoreUrl() ? "Chrome Web Store" : "Chrome Web Store — Coming Soon"}
            </span>
            <div className="mt-6">
              {hasChromeStoreUrl() ? (
                <a
                  href={billing.chromeStoreUrl}
                  className="inline-flex rounded-full bg-indigo px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-soft"
                >
                  Add to Chrome
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    disabled
                    className="cursor-not-allowed rounded-full bg-slate-200 px-6 py-3 text-sm font-semibold text-slate-500"
                  >
                    Add to Chrome
                  </button>
                  <p className="mt-2 text-sm text-slate-500">Available soon on the Chrome Web Store</p>
                </>
              )}
            </div>
            <details className="mx-auto mt-8 max-w-md rounded-2xl bg-mist px-4 py-3 text-left text-sm text-slate-600">
              <summary className="cursor-pointer font-medium text-midnight">Open-source core</summary>
              <p className="mt-2">
                Want to inspect how HideIt works?{" "}
                <a className="font-medium text-indigo underline" href={GITHUB_URL} target="_blank" rel="noreferrer">
                  View on GitHub
                </a>
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="font-display text-3xl font-semibold">Privacy, in plain language</h2>
          <p className="mt-4 leading-7 text-slate-600">
            HideIt remembers what you hide so the same site can stay tidy later. Those notes stay
            in your browser. HideIt does not build a profile of the pages you read, and the free
            product does not send your hide list to a company server.
          </p>
          <a href="/privacy" className="mt-4 inline-flex text-sm font-semibold text-indigo">
            Read the full privacy policy
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
