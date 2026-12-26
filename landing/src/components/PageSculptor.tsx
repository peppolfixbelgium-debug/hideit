import { useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";

type WidgetId = "promo" | "trending" | "newsletter" | "video" | "recommended";

const widgetLabels: Record<WidgetId, string> = {
  promo: "Promo strip",
  trending: "Trending sidebar",
  newsletter: "Newsletter popup",
  video: "Autoplay video",
  recommended: "Recommended banner",
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function PageSculptor() {
  const [armed, setArmed] = useState(true);
  const [hidden, setHidden] = useState<WidgetId[]>([]);
  const [dissolving, setDissolving] = useState<WidgetId[]>([]);
  const [history, setHistory] = useState<WidgetId[]>([]);
  const [hover, setHover] = useState<WidgetId | null>(null);
  const pendingHide = useRef(new Set<WidgetId>());

  const hiddenCount = hidden.length + dissolving.length;
  const trendingGone = hidden.includes("trending");
  const promoGone = hidden.includes("promo");

  const status = useMemo(() => {
    if (!armed) return "Arm Click-to-Hide, then hover a noisy block.";
    if (hiddenCount === 0) return "Hover a widget, then click to hide it permanently.";
    return `${hiddenCount} element${hiddenCount === 1 ? "" : "s"} hidden`;
  }, [armed, hiddenCount]);

  function hideItem(id: WidgetId) {
    if (!armed || hidden.includes(id) || dissolving.includes(id) || pendingHide.current.has(id)) {
      return;
    }
    pendingHide.current.add(id);
    setDissolving((current) => [...current, id]);
    setHistory((current) => [...current, id]);
    setHover(null);
    const delay = prefersReducedMotion() ? 0 : 420;
    window.setTimeout(() => {
      if (!pendingHide.current.has(id)) return;
      pendingHide.current.delete(id);
      setHidden((current) => (current.includes(id) ? current : [...current, id]));
      setDissolving((current) => current.filter((item) => item !== id));
    }, delay);
  }

  function undo() {
    const last = history[history.length - 1];
    if (!last) return;
    pendingHide.current.delete(last);
    setHistory((current) => current.slice(0, -1));
    setHidden((current) => current.filter((id) => id !== last));
    setDissolving((current) => current.filter((id) => id !== last));
  }

  function showAll() {
    pendingHide.current.clear();
    setHidden([]);
    setDissolving([]);
    setHistory([]);
    setHover(null);
  }

  function widgetClass(id: WidgetId, extra: string, overlay = false) {
    const gone = hidden.includes(id);
    const fading = dissolving.includes(id);
    const targeted = armed && hover === id && !gone && !fading;
    return [
      extra,
      "sculpt-widget",
      overlay ? "sculpt-overlay" : "",
      gone ? "is-gone" : "",
      fading ? "is-dissolving" : "",
      targeted ? "is-target" : "",
      armed && !gone ? "cursor-crosshair" : "",
    ]
      .filter(Boolean)
      .join(" ");
  }

  function pickProps(id: WidgetId) {
    return {
      onMouseEnter: () => {
        if (armed) setHover(id);
      },
      onMouseLeave: () => setHover((current) => (current === id ? null : current)),
      onClick: (event: MouseEvent) => {
        if (!armed) return;
        event.preventDefault();
        hideItem(id);
      },
    };
  }

  function HoverTag({ id }: { id: WidgetId }) {
    if (!(armed && hover === id && !hidden.includes(id) && !dissolving.includes(id))) {
      return null;
    }
    const placement =
      id === "promo"
        ? "right-3 top-1/2 -translate-y-1/2"
        : "-top-3 left-3";
    return (
      <span
        className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-full bg-indigo px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white shadow-dock ${placement}`}
      >
        Click to hide permanently
      </span>
    );
  }

  function Widget({
    id,
    className,
    overlay,
    children,
  }: {
    id: WidgetId;
    className: string;
    overlay?: boolean;
    children: ReactNode;
  }) {
    return (
      <div className={widgetClass(id, className, overlay)} {...pickProps(id)} aria-label={widgetLabels[id]}>
        <HoverTag id={id} />
        {children}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-lift">
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200 bg-alabaster px-4 py-3 md:px-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
          <span className="ml-2 hidden text-xs tracking-wide text-zinc-400 sm:inline">meridian.daily / culture</span>
        </div>
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400">Live page sculptor</p>
      </div>

      <div className="relative bg-[#f7f4ee] pb-28 text-zinc-800 md:pb-24">
        <Widget
          id="promo"
          className={`bg-ink px-4 py-2.5 text-center text-[12px] font-medium tracking-wide text-white ${
            promoGone ? "" : "max-h-16"
          }`}
        >
          Weekend flash sale — 40% off everything. Ends tonight.
        </Widget>

        <div className="border-b border-zinc-200/80 bg-[#fbfaf7] px-5 py-4 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-3xl italic tracking-tight text-ink md:text-4xl">Meridian</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-zinc-400">Saturday culture edition</p>
            </div>
            <p className="hidden text-xs text-zinc-400 md:block">Long read · 8 min</p>
          </div>
        </div>

        <div
          className={`grid gap-6 px-5 py-6 md:px-8 ${
            trendingGone ? "md:grid-cols-1" : "md:grid-cols-[minmax(0,1fr)_240px]"
          }`}
        >
          <article>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo">Essay</p>
            <h3 className="mt-2 max-w-2xl font-display text-3xl leading-tight text-ink md:text-5xl">
              The page you opened is still in there, under the noise.
            </h3>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-zinc-600">
              A quiet magazine layout should feel like paper: a headline, a paragraph, room to
              think. Instead the modern web stacks a sale strip, a looping clip, a newsletter
              card, and a column of stories you never asked to see.
            </p>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-zinc-600">
              HideIt lets you sculpt the page back to the article. Point at the clutter, click
              once, and the layout reflows as if those widgets were never printed.
            </p>

            <Widget
              id="video"
              className="mt-6 max-h-64 rounded-2xl bg-ink text-white"
            >
              <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl md:h-52">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.45),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(236,72,153,0.35),transparent_42%)]" />
                <div className="relative flex flex-col items-center gap-2">
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em]">
                    Autoplay
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink">▶</span>
                  <p className="text-sm font-medium">City lights, looping without permission</p>
                </div>
              </div>
            </Widget>
          </article>

          <Widget
            id="trending"
            className={`rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm ${
              trendingGone ? "" : "max-h-[420px]"
            }`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-magenta">Trending Right Now</p>
            <ul className="mt-3 space-y-3 text-sm text-zinc-600">
              <li className="border-b border-zinc-100 pb-2">Five headlines engineered to interrupt you</li>
              <li className="border-b border-zinc-100 pb-2">A ranking you did not subscribe to</li>
              <li className="border-b border-zinc-100 pb-2">Sponsored “most read” filler</li>
              <li>Another recycled culture take</li>
            </ul>
          </Widget>
        </div>

        <Widget
          id="recommended"
          className="mx-5 mb-8 max-h-[36rem] rounded-2xl border border-zinc-200 bg-white p-4 md:mx-8"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">Recommended for you</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {["A list you never opened", "Another recycled story", "Sponsored suggestion"].map((item) => (
              <div key={item} className="rounded-xl bg-alabaster px-3 py-3 text-sm text-zinc-600">
                {item}
              </div>
            ))}
          </div>
        </Widget>

        <Widget
          id="newsletter"
          overlay
          className="absolute bottom-28 right-4 z-10 w-[min(calc(100%-2rem),260px)] rounded-2xl border border-zinc-200 bg-white p-4 shadow-dock md:bottom-24 md:right-8"
        >
          <p className="text-sm font-semibold text-ink">Subscribe to Newsletter</p>
          <p className="mt-1 text-xs leading-5 text-zinc-500">A floating card that covers the last paragraph.</p>
          <div className="mt-3 h-9 rounded-lg bg-zinc-100" />
          <div className="mt-2 h-8 rounded-lg bg-ink" />
        </Widget>

        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center px-3">
          <div className="frost-dock pointer-events-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-2 rounded-[28px] border border-white/80 px-3 py-2 shadow-dock md:rounded-full">
            <button
              type="button"
              onClick={() => setArmed((value) => !value)}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold ${
                armed ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-zinc-200"
              }`}
            >
              {armed ? "Click-to-Hide: Armed" : "Click-to-Hide"}
            </button>
            <button
              type="button"
              onClick={undo}
              className="rounded-full bg-white px-3.5 py-2 text-xs font-medium text-ink ring-1 ring-zinc-200"
            >
              Undo
            </button>
            <button
              type="button"
              onClick={showAll}
              className="rounded-full bg-white px-3.5 py-2 text-xs font-medium text-ink ring-1 ring-zinc-200"
            >
              Show All
            </button>
            <span className="rounded-full bg-indigo/10 px-3 py-2 text-xs font-semibold text-indigo">
              {hiddenCount} element{hiddenCount === 1 ? "" : "s"} hidden
            </span>
          </div>
        </div>
      </div>
      <p className="sr-only">{status}</p>
    </div>
  );
}
