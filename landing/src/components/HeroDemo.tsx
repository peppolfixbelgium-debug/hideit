import { useMemo, useState, type MouseEvent } from "react";

type DemoId = "promo" | "recommended" | "newsletter" | "trending";

const labels: Record<DemoId, string> = {
  promo: "Sticky promo banner",
  recommended: "Recommended sidebar",
  newsletter: "Newsletter popup",
  trending: "Trending widget",
};

export function HeroDemo() {
  const [picking, setPicking] = useState(false);
  const [hidden, setHidden] = useState<DemoId[]>([]);
  const [history, setHistory] = useState<DemoId[]>([]);
  const [hover, setHover] = useState<DemoId | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleHidden = showAll ? [] : hidden;

  const status = useMemo(() => {
    if (picking) return "Hover a noisy block, then click to hide it.";
    if (hidden.length === 0) return "Turn on Click-to-Hide and try the cluttered page.";
    return `${hidden.length} item${hidden.length === 1 ? "" : "s"} tucked away.`;
  }, [hidden.length, picking]);

  function hideItem(id: DemoId) {
    if (!picking || hidden.includes(id)) return;
    setHidden((current) => [...current, id]);
    setHistory((current) => [...current, id]);
    setShowAll(false);
  }

  function undo() {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((current) => current.slice(0, -1));
    setHidden((current) => current.filter((id) => id !== last));
    setShowAll(false);
  }

  function onHover(id: DemoId) {
    if (picking) setHover(id);
  }

  function itemClass(id: DemoId, extra: string) {
    const gone = visibleHidden.includes(id);
    const active = picking && hover === id && !gone;
    return [
      extra,
      gone ? "hidden" : "",
      picking ? "cursor-crosshair" : "",
      active ? "relative z-10 shadow-glow ring-2 ring-indigo" : "",
    ]
      .filter(Boolean)
      .join(" ");
  }

  function pickProps(id: DemoId) {
    return {
      onMouseEnter: () => onHover(id),
      onMouseLeave: () => setHover((current) => (current === id ? null : current)),
      onClick: (event: MouseEvent) => {
        if (!picking) return;
        event.preventDefault();
        hideItem(id);
      },
    };
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald" />
          <span className="ml-2 text-xs text-slate-500">dailyjournal.example</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setPicking((value) => !value)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              picking ? "bg-indigo text-white" : "bg-midnight text-white"
            }`}
          >
            {picking ? "Click-to-Hide on" : "Click-to-Hide"}
          </button>
          <button
            type="button"
            onClick={undo}
            className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700"
          >
            Undo
          </button>
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700"
          >
            {showAll ? "Hide saved" : "Show All"}
          </button>
        </div>
      </div>

      <div className="relative min-h-[420px] bg-[#f6f1e8] text-slate-800">
        <div
          className={itemClass("promo", "bg-amber-200 px-4 py-2 text-center text-sm font-medium")}
          {...pickProps("promo")}
        >
          Weekend sale — 40% off everything
          {picking && hover === "promo" ? (
            <span className="ml-2 rounded-full bg-midnight px-2 py-0.5 text-[10px] text-white">
              {labels.promo}
            </span>
          ) : null}
        </div>
        <div className="grid gap-4 p-4 md:grid-cols-[1fr_180px]">
          <article className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-indigo">Morning edition</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-midnight">
              A quieter way to read the web
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Keep the story. Tuck away the banners, popups, and sidebars that fight for your
              attention. HideIt remembers what you hid the next time you open the same site.
            </p>
            <div
              className={itemClass("trending", "mt-4 rounded-xl bg-indigo/10 p-3 text-sm")}
              {...pickProps("trending")}
            >
              <p className="font-semibold text-midnight">Trending now</p>
              <p className="text-slate-600">Five noisy headlines you did not ask for.</p>
            </div>
          </article>
          <aside
            className={itemClass("recommended", "rounded-2xl bg-white p-4 shadow-sm")}
            {...pickProps("recommended")}
          >
            <p className="text-sm font-semibold">Recommended for you</p>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li className="rounded-lg bg-slate-50 p-2">A list you never opened</li>
              <li className="rounded-lg bg-slate-50 p-2">Another recycled story</li>
              <li className="rounded-lg bg-slate-50 p-2">Sponsored suggestion</li>
            </ul>
          </aside>
        </div>
        <div
          className={itemClass(
            "newsletter",
            "absolute bottom-4 right-4 w-52 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg",
          )}
          {...pickProps("newsletter")}
        >
          <p className="text-sm font-semibold">Join the newsletter</p>
          <p className="mt-1 text-xs text-slate-500">A floating box that covers the page.</p>
          <div className="mt-3 h-8 rounded-lg bg-slate-100" />
        </div>
      </div>
      <p className="border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-500">{status}</p>
    </div>
  );
}
