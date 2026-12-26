import { useEffect, useRef, useState } from "react";
import { billing, billingIdentityLine, hasChromeStoreUrl, hasProCheckoutUrl } from "./config/billing";

const GITHUB_URL = "https://github.com/peppolfixbelgium-debug/hideit";

const CHANNELS = [
  ["CH 01 · BANNER", "Mega Sale!!!", "Sticky top bar screaming -70% at you."],
  ["CH 02 · POPUP", "Wait! Don’t go!", "Exit-intent modal, third time today."],
  ["CH 03 · AUTOPLAY", "Video with sound", "Starts blasting before you read a word."],
  ["CH 04 · COOKIE WALL", "We value privacy", "Half the screen, zero real choice."],
  ["CH 05 · CHAT BUBBLE", "Hi!! Need help??", "Pulsing dot begging for a click."],
] as const;

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    new URLSearchParams(window.location.search).get("theme") === "light" ? "light" : "dark",
  );
  const [muted, setMuted] = useState<boolean[]>(CHANNELS.map(() => false));
  const [master, setMaster] = useState(100);
  const [siteOn, setSiteOn] = useState(true);
  const [pickerOn, setPickerOn] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const levelRef = useRef(98);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const mutedCount = muted.filter(Boolean).length;
  const level = Math.round(((5 - mutedCount) / 5) * 98 * (master / 100));
  levelRef.current = level;

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let t = 0;
    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      const w = (cv.width = cv.offsetWidth * 2);
      const h = (cv.height = 220);
      ctx.clearRect(0, 0, w, h);
      const amp = levelRef.current / 98;
      const light = themeRef.current === "light";
      for (let x = 0; x < w; x += 14) {
        const n = Math.sin(x * 0.012 + t) * Math.cos(x * 0.004 - t * 0.7) + Math.sin(x * 0.05 + t * 2) * 0.35;
        const bh = Math.max(4, Math.abs(n) * h * 0.46 * amp);
        ctx.fillStyle = (x / 14) % 7 === 0 ? "#ff2e88" : light ? "#141318" : "#ffd400";
        ctx.fillRect(x, h / 2 - bh, 8, bh * 2);
      }
      t += 0.045;
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [theme]);

  const muteAll = () =>
    CHANNELS.forEach((_, i) =>
      window.setTimeout(
        () => setMuted((m) => m.map((v, j) => (j === i ? true : v))),
        i * 130,
      ),
    );
  const undo = () => {
    setMuted(CHANNELS.map(() => false));
    setMaster(100);
  };
  const identity = billingIdentityLine();

  return (
    <div className="v5" data-theme={theme} id="top">
      <nav>
        <a className="logo" href="#top">Hide<b>It</b><span>CHROME</span></a>
        <div className="navr">
          <a href="#desk">Demo</a>
          <a href="#how">How</a>
          <a href="#pricing">Pricing</a>
          <a href="#privacy">Privacy</a>
          <button className="tgl" aria-label="Toggle theme" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            {theme === "light" ? "DARK" : "LIGHT"}
          </button>
        </div>
      </nav>

      <header className="hero">
        <span className="kick">THE WEB IS TOO LOUD</span>
        <h1>Turn the<br /><span className="out">web</span> <span className="yel">down.</span></h1>
        <p className="sub">
          Every page is shouting — banners, popups, autoplay, sticky bars. <b>HideIt is the mixing desk:</b>{" "}
          point at the noise, pull its fader to zero, and it stays silent on every visit.
        </p>
        <div className="cta">
          {hasChromeStoreUrl() ? (
            <a className="big" href={billing.chromeStoreUrl}>Add to Chrome</a>
          ) : (
            <button className="big" onClick={muteAll}>Mute everything</button>
          )}
          <button className="ghost" onClick={undo}>Undo</button>
          <span className="note">
            {hasChromeStoreUrl() ? "Free core · Pro planned" : "Coming soon to Chrome Web Store · Free core · Pro planned"}
          </span>
        </div>

        <section className="desk" id="desk" aria-label="Interactive demo">
          <div className="deskhead">
            <h2>Live demo — click a channel to mute it</h2>
            <div className="db">NOISE&nbsp; {level} dB</div>
          </div>
          <canvas id="wave" ref={canvasRef} aria-hidden="true" />
          <div className="channels">
            {CHANNELS.map(([tag, title, body], i) => (
              <button
                key={tag}
                className={`ch${muted[i] ? " muted" : ""}`}
                aria-pressed={muted[i]}
                onClick={() => setMuted((m) => m.map((v, j) => (j === i ? !v : v)))}
              >
                <span className="tag">{tag}</span>
                <h3>{title}</h3>
                <p>{body}</p>
                <span className="eq" aria-hidden="true">
                  {Array.from({ length: 9 }, (_, j) => (
                    <i
                      key={j}
                      style={{
                        height: `${30 + ((i * 37 + j * 53) % 70)}%`,
                        animationDelay: `${j * 0.07}s`,
                        animationDuration: `${0.35 + ((i + j) % 5) * 0.09}s`,
                      }}
                    />
                  ))}
                </span>
                <span className="stamp">MUTED</span>
              </button>
            ))}
          </div>
          <div className="faderrow">
            <label htmlFor="master">Master fader</label>
            <input
              type="range" id="master" min={0} max={100} value={master}
              aria-label="Master noise fader"
              onChange={(e) => setMaster(Number(e.target.value))}
            />
            <span className="note">{mutedCount} of 5 muted{mutedCount === 5 ? " — silence. Beautiful." : ""}</span>
          </div>
        </section>
      </header>

      <div className="marquee" aria-hidden="true">
        <div>&nbsp;No banners ✕ No popups ✕ No autoplay ✕ No sticky bars ✕ No cookie walls ✕ No banners ✕ No popups ✕ No autoplay ✕ No sticky bars ✕ No cookie walls ✕</div>
      </div>

      <main className="grid" id="how">
        <div className="feat">
          {[
            ["01", "Point at the noise", "Alt+Shift+H, hover anything annoying, click. That element is muted — instantly, on that site, on every return visit while the page structure still matches."],
            ["02", "Per-site channels", "Every site gets its own channel strip. Rules live on your device, not on a server. No account, no tracking."],
            ["03", "Undo in one tap", "Muted the wrong thing? Show-all brings everything back. Nothing is deleted, only silenced."],
            ["04", "Honest limits", "HideIt runs on pages you visit to apply your rules — broad access, narrow behaviour. Content inside some iframes and shadow-DOM popups can't be reached yet."],
          ].map(([n, title, body]) => (
            <div className="f" key={n}><div className="n">{n}</div><h3>{title}</h3><p>{body}</p></div>
          ))}
        </div>
        <aside className="popup" aria-label="Extension popup preview">
          <h3>Hide<b>It</b> <span style={{ color: "var(--yel)", fontSize: 13, letterSpacing: 2 }}>POPUP</span></h3>
          <div className="row"><span>Mute this site</span>
            <button className="sw" role="switch" aria-checked={siteOn} aria-label="Mute this site" onClick={() => setSiteOn(!siteOn)} /></div>
          <div className="row"><span>Picker mode</span>
            <button className="sw" role="switch" aria-checked={pickerOn} aria-label="Picker mode" onClick={() => setPickerOn(!pickerOn)} /></div>
          <div className="row"><span>{mutedCount} of 5 channels muted here</span>
            <span style={{ color: "var(--yel)", fontWeight: 900 }}>{level} dB</span></div>
          <button className="big" onClick={() => {
            const next = muted.findIndex((m) => !m);
            if (next >= 0) setMuted((m) => m.map((v, j) => (j === next ? true : v)));
          }}>Pick an element</button>
        </aside>
      </main>

      <section className="section" id="pricing">
        <span className="kick">PRICING</span>
        <h2>Free core.<br />Pro later.</h2>
        <div className="cards">
          <article className="card hot">
            <p className="note">FREE</p>
            <div className="price">$0</div>
            <p>Everything you need to turn everyday pages down.</p>
            <ul>
              <li>Click-to-hide on regular http/https pages (not browser pages, iframes, or shadow-DOM popups)</li>
              <li>Saved mute choices for each site</li>
              <li>Undo, show all, and per-site lists</li>
              <li>Dark, light, or system theme</li>
              <li>Local rule storage — no account, no tracking</li>
            </ul>
          </article>
          <article className="card">
            <p className="note">{hasProCheckoutUrl() ? "PRO" : "PRO · COMING SOON"}</p>
            <h3>Optional extras</h3>
            <p>For people who want more control later. Strictly opt-in.</p>
            <ul>
              <li>Cloud sync across your own devices</li>
              <li>Custom selectors for precise page rules</li>
              <li>Export and import your hide rules</li>
              <li>Site profiles such as Reading Mode and Work Mode</li>
              <li>Simple license key unlock</li>
            </ul>
            {hasProCheckoutUrl() ? (
              <a className="big" href={billing.proCheckoutUrl}>Get Pro</a>
            ) : (
              <p className="note">Pro launching soon — checkout is closed, nothing to buy today.</p>
            )}
          </article>
        </div>
      </section>

      <section className="section" id="privacy">
        <span className="kick">PRIVACY</span>
        <h2>Your rules stay<br />on your device.</h2>
        <div className="cards">
          {[
            ["Local rules", "Hide rules live on your device and are not uploaded. Optional Pro license activation contacts the license service only after you click Activate."],
            ["Zero tracking", "No analytics, no ads profile, and no quiet background reporting."],
            ["Broad access, explained", "HideIt runs on http/https pages so saved rules can re-apply automatically. It does not collect browsing history or upload page content."],
            ["Open-source core", "The core product can be inspected. You do not have to take our word for it."],
          ].map(([title, body]) => (
            <article className="card" key={title}><h3>{title}</h3><p>{body}</p></article>
          ))}
        </div>
        <p style={{ marginTop: 18 }}><a href="/privacy" style={{ fontWeight: 900 }}>Read the full privacy policy →</a></p>
      </section>

      <section className="section" id="install">
        <span className="kick">INSTALL</span>
        <h2>{hasChromeStoreUrl() ? "Add it to Chrome." : "Coming soon to Chrome."}</h2>
        <div className="cta">
          {hasChromeStoreUrl() ? (
            <a className="big" href={billing.chromeStoreUrl}>Add to Chrome</a>
          ) : (
            <>
              <button className="big" disabled>Add to Chrome</button>
              <span className="note">Available soon on the Chrome Web Store</span>
            </>
          )}
          <a className="ghost" href={GITHUB_URL} target="_blank" rel="noreferrer">View on GitHub</a>
        </div>
      </section>

      <p className="honest">
        <b>Straight talk:</b>{" "}
        {hasChromeStoreUrl()
          ? "Pro is planned and checkout is closed until it launches — the free core is the product today."
          : "HideIt is not in the Chrome Web Store yet, checkout is closed, and Pro is planned — nothing to buy today."}{" "}
        Your mute rules stay in local browser storage; the only network call the extension makes is licence
        activation if you ever choose Pro.
      </p>

      <footer>
        <span>Hide<b style={{ color: "var(--pink)" }}>It</b> — Turn the web down.</span>
        <span>
          <a href="#desk">Demo</a><a href="#pricing">Pricing</a><a href="/privacy">Privacy</a><a href="#install">Install</a>
        </span>
        {identity ? <span>{identity}</span> : null}
      </footer>
    </div>
  );
}
