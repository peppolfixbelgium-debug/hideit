import { Capabilities } from "./components/Capabilities";
import { Footer } from "./components/Footer";
import { Logo } from "./components/Logo";
import { Navbar } from "./components/Navbar";
import { PageSculptor } from "./components/PageSculptor";
import { billing, hasChromeStoreUrl, hasProCheckoutUrl } from "./config/billing";

const GITHUB_URL = "https://github.com/peppolfixbelgium-debug/hideit";

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-alabaster text-ink">
      <Navbar />

      <section id="playground" className="aurora-wash scroll-mt-24">
        <div className="mx-auto max-w-[1400px] px-4 pb-8 pt-14 md:px-8 md:pt-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-indigo">
            Interactive canvas
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] tracking-tight text-ink md:text-7xl">
            Point. Click. <span className="accent-underline italic">Gone forever.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 md:text-lg">
            HideIt is a page sculptor for the cluttered web. Try the live magazine below — no
            install needed — then keep the same quiet layout the next time you visit.
          </p>
        </div>
        <div className="px-3 pb-16 md:px-6 md:pb-24">
          <PageSculptor />
        </div>
      </section>

      <Capabilities />

      <section id="privacy" className="scroll-mt-24 border-t border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-indigo">Privacy</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
              Your cleaner web stays with you
            </h2>
          </div>
          <div className="space-y-6 text-[15px] leading-7 text-zinc-600">
            <p>
              HideIt remembers what you hide so the same site can stay tidy later. Those notes
              stay in your browser. HideIt does not build a profile of the pages you read, and
              the free product does not send your hide list to a company server.
            </p>
            <p>
              No analytics, no ads profile, and no quiet background reporting. HideIt only needs
              to work on the pages where you choose to hide clutter.
            </p>
            <a href="/privacy" className="inline-flex text-sm font-semibold text-ink underline decoration-indigo/40 underline-offset-4">
              Read the full privacy policy
            </a>
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 border-t border-zinc-200">
        <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8 md:py-24">
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-indigo">Pricing</p>
          <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">Studio plans</h2>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-zinc-600">
            Start free. Pro is optional, strictly opt-in, and only appears when checkout is ready.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-[28px] border border-zinc-200 bg-white p-8 shadow-lift md:p-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-zinc-400">Free</p>
              <h3 className="mt-3 font-display text-5xl">$0</h3>
              <p className="mt-3 text-sm text-zinc-500">Everything you need to clean everyday pages.</p>
              <ul className="mt-8 space-y-3 text-sm text-zinc-700">
                <li>Click-to-hide on any regular website</li>
                <li>Saved hide choices for each site</li>
                <li>Undo, show all, and per-site lists</li>
                <li>Dark, light, or system appearance</li>
                <li>Stays on your device</li>
              </ul>
            </article>
            <article className="rounded-[28px] bg-ink p-8 text-white shadow-lift md:p-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-indigo-soft">
                {hasProCheckoutUrl() ? "Pro" : "Pro · Coming soon"}
              </p>
              <h3 className="mt-3 font-display text-5xl">Optional extras</h3>
              <p className="mt-3 text-sm text-zinc-400">For people who want more control later.</p>
              <ul className="mt-8 space-y-3 text-sm text-zinc-200">
                <li>Cloud sync across your own devices</li>
                <li>Precise page rules for stubborn layouts</li>
                <li>Export and import your hide rules</li>
                <li>Site profiles such as Reading Mode and Work Mode</li>
                <li>Simple license key unlock</li>
              </ul>
              {hasProCheckoutUrl() ? (
                <a
                  href={billing.proCheckoutUrl}
                  className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink"
                >
                  Get Pro
                </a>
              ) : (
                <p className="mt-8 text-sm text-zinc-400">Pro launching soon</p>
              )}
            </article>
          </div>
        </div>
      </section>

      <section id="install" className="scroll-mt-24 bg-ink text-white">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-4 py-20 md:flex-row md:items-end md:justify-between md:px-8 md:py-28">
          <div className="max-w-2xl">
            <Logo className="h-12 w-12" />
            <h2 className="mt-6 font-display text-5xl tracking-tight md:text-6xl">Get HideIt for Chrome</h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-zinc-400">
              Hide banners, popups, and sidebars with a click. Your choices stay on your device.
            </p>
            <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-indigo-soft">
              {hasChromeStoreUrl() ? "Chrome Web Store" : "Chrome Web Store — Coming Soon"}
            </p>
          </div>
          <div className="flex min-w-[220px] flex-col items-start gap-3">
            {hasChromeStoreUrl() ? (
              <a
                href={billing.chromeStoreUrl}
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink"
              >
                Add to Chrome
              </a>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  className="cursor-not-allowed rounded-full bg-white/15 px-6 py-3 text-sm font-semibold text-white/70"
                >
                  Add to Chrome
                </button>
                <p className="text-sm text-zinc-500">Available soon on the Chrome Web Store</p>
              </>
            )}
            <details className="mt-4 w-full max-w-sm text-sm text-zinc-500">
              <summary className="cursor-pointer font-medium text-zinc-300">Open-source core</summary>
              <p className="mt-2">
                Want to inspect how HideIt works?{" "}
                <a className="font-medium text-white underline" href={GITHUB_URL} target="_blank" rel="noreferrer">
                  View on GitHub
                </a>
              </p>
            </details>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
