import { billing, billingIdentityLine } from "./config/billing";
import { Logo } from "./components/Logo";

export function PrivacyPage() {
  const identity = billingIdentityLine();

  return (
    <div className="min-h-screen bg-mist text-midnight">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <a href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8" />
            <span className="font-display font-semibold">HideIt</span>
          </a>
          <a
            href="/"
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-indigo"
          >
            Back to HideIt
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo">Privacy Policy</p>
        <h1 className="mt-3 font-display text-4xl font-semibold">Your hide choices stay with you</h1>
        <p className="mt-4 text-slate-600">Last updated: December 26, 2026</p>

        <div className="mt-10 space-y-8 text-[15px] leading-7 text-slate-700">
          <section>
            <h2 className="font-display text-xl font-semibold text-midnight">The short version</h2>
            <p className="mt-2">
              HideIt is built to hide page clutter and remember those choices on your own device.
              The free product does not create an account, does not sell data, and does not send
              your browsing activity to HideIt or anyone else.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-midnight">What HideIt stores</h2>
            <p className="mt-2">
              When you hide something, HideIt saves a local note for that website: which part of
              the page to hide, a short label, and whether the rule is on. It also stores your
              theme preference, whether HideIt is turned on, and an optional Pro license key if
              you enter one. This information stays in the browser on your computer.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-midnight">What HideIt does not collect</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>No analytics or telemetry</li>
              <li>No advertising identifiers</li>
              <li>No account, email, or payment details in the free product</li>
              <li>No copy of the pages you visit sent to a HideIt server</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-midnight">Why HideIt needs page access</h2>
            <p className="mt-2">
              To hide clutter and bring the same clean layout back when you return, HideIt needs
              to read the page you are viewing and apply your saved choices. That access is used
              only for hiding and restoring elements. It is not used to profile you.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-midnight">Network activity</h2>
            <p className="mt-2">
              HideIt does not send analytics or tracking requests. The free extension does not
              contact a HideIt server. If you choose to activate a Pro license, HideIt contacts
              the license service only after you click Activate License, and only to confirm that
              key.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-midnight">Pro features</h2>
            <p className="mt-2">
              Optional Pro tools such as cloud sync are not active in this version. If they launch
              later, they will be opt-in and described clearly before any data leaves your device.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-midnight">Your controls</h2>
            <p className="mt-2">
              You can undo a hide, show everything again, delete a saved item, clear one website,
              or clear every website from Settings. Uninstalling HideIt removes the local data
              stored with the extension.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold text-midnight">Contact</h2>
            <p className="mt-2">
              {billing.billingEmail
                ? `Questions about this policy can be sent to ${billing.billingEmail}.`
                : "Questions about this policy can be sent through the HideIt project page linked from the install section of the website."}
              {identity ? ` ${identity}.` : ""}
            </p>
          </section>
        </div>
      </main>
      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 text-sm text-slate-500">
          <a href="/" className="font-medium text-indigo">
            Back to HideIt
          </a>
          {identity ? <p>{identity}</p> : null}
        </div>
      </footer>
    </div>
  );
}
