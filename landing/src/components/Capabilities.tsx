const rows = [
  {
    num: "01",
    title: "Permanent per-site memory",
    body: "Hide a banner on a news site and a sidebar on a shop. Each website keeps its own quiet layout, and HideIt brings that layout back the next time you visit.",
    visual: "memory",
  },
  {
    num: "02",
    title: "One-click undo & restore",
    body: "Changed your mind? Undo the last hide, or show everything again. The page returns without a scavenger hunt through settings.",
    visual: "undo",
  },
  {
    num: "03",
    title: "Zero tracking. 100% on-device.",
    body: "Your hide choices stay on your computer. HideIt does not build a profile of the pages you read, and the free product never sends that list away.",
    visual: "device",
  },
  {
    num: "04",
    title: "Instant dark & light mode",
    body: "HideIt controls follow your system appearance, or you can pick light or dark. The page stays readable either way.",
    visual: "theme",
  },
] as const;

function MicroVisual({ kind }: { kind: (typeof rows)[number]["visual"] }) {
  if (kind === "memory") {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-4">
          <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-400">meridian.daily</p>
          <div className="mt-3 h-2 w-3/4 rounded bg-zinc-200" />
          <div className="mt-2 h-2 w-full rounded bg-zinc-100" />
          <p className="mt-4 text-xs font-medium text-indigo">Promo strip hidden</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-4">
          <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-400">atelier.shop</p>
          <div className="mt-3 h-2 w-2/3 rounded bg-zinc-200" />
          <div className="mt-2 h-2 w-5/6 rounded bg-zinc-100" />
          <p className="mt-4 text-xs font-medium text-magenta">Sidebar hidden</p>
        </div>
      </div>
    );
  }

  if (kind === "undo") {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>Last action</span>
          <span className="rounded-full bg-ink px-2.5 py-1 font-semibold text-white">Undo</span>
        </div>
        <div className="mt-4 rounded-xl border border-dashed border-indigo/40 bg-indigo/5 px-4 py-6 text-center text-sm text-indigo">
          Newsletter popup restored
        </div>
      </div>
    );
  }

  if (kind === "device") {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="mx-auto w-40 rounded-[28px] border border-zinc-200 bg-alabaster p-3">
          <div className="rounded-2xl bg-white p-3 shadow-sm">
            <div className="h-2 w-16 rounded bg-zinc-200" />
            <div className="mt-3 space-y-2">
              <div className="h-8 rounded-lg bg-indigo/10" />
              <div className="h-8 rounded-lg bg-zinc-100" />
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs font-medium text-zinc-500">Choices stay on this device</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-zinc-200">
      <div className="bg-white p-5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-400">Light</p>
        <div className="mt-4 h-16 rounded-xl bg-alabaster" />
      </div>
      <div className="bg-ink p-5 text-white">
        <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-400">Dark</p>
        <div className="mt-4 h-16 rounded-xl bg-white/10" />
      </div>
    </div>
  );
}

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 border-t border-zinc-200">
      <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8 md:py-24">
        <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-indigo">Capabilities</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl tracking-tight text-ink md:text-5xl">
          Four quiet tools. No dashboard required.
        </h2>
      </div>
      {rows.map((row, index) => {
        const reverse = index % 2 === 1;
        return (
          <article
            key={row.num}
            className="border-t border-zinc-200"
          >
            <div
              className={`mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-12 md:grid-cols-2 md:px-8 md:py-16 ${
                reverse ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div>
                <p className="font-display text-7xl leading-none text-zinc-200 md:text-8xl">{row.num}</p>
                <h3 className="mt-4 font-display text-3xl tracking-tight text-ink md:text-4xl">{row.title}</h3>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-zinc-600">{row.body}</p>
              </div>
              <MicroVisual kind={row.visual} />
            </div>
          </article>
        );
      })}
    </section>
  );
}
