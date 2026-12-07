"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Lenis from "lenis";
import { bus } from "@/stage/bus";

const smoothstep = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a))); // works for a > b too
  return t * t * (3 - 2 * t);
};

/**
 * Fixed WebGL stage behind the page. The scene module (and three.js with it) loads
 * after hydration so it never blocks first paint; until it arrives, and on devices
 * without WebGL, the CSS cyclorama in globals.css stands in.
 */
export function Stage() {
  const ref = useRef(null);

  useEffect(() => {
    let disposed = false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    const readCue = () => {
      // A cue holds while its section owns the viewport and only cross-fades as the
      // next section's top climbs from the bottom edge to the middle of the screen.
      const secs = [...document.querySelectorAll("section[data-cue]")];
      const tops = secs.map((sec) => sec.getBoundingClientRect().top);
      let i = 0;
      while (i < secs.length - 1 && tops[i + 1] <= innerHeight * 0.5) i++;
      const next = tops[i + 1];
      const blend = next === undefined ? 0 : smoothstep(innerHeight * 0.62, innerHeight * 0.18, next);
      return i + blend;
    };
    const update = () => {
      const s = readCue();
      bus.stage?.setCue(s);
      const i = Math.round(s);
      root.dataset.cue = String(i);
      bus.setActive(i);
      // the header only takes a ground when actual content (not open stage) is under it
      const covered = [...document.querySelectorAll("main :is(h2, h3, h4, p, li, dl, figure, img, .portrait, .btn)")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < 76 && r.bottom > 8 && r.width > 0;
      });
      if (covered) root.dataset.scrolled = ""; else delete root.dataset.scrolled;
      const under = [...document.querySelectorAll(".project")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < 64 && r.bottom > 20;
      });
      if (under) root.dataset.under = "band"; else delete root.dataset.under;
    };

    if (!reduce) {
      bus.lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
      bus.lenis.on("scroll", update);
    }
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();

    import("@/stage/scene").then(({ createStage }) => {
      if (disposed || !ref.current) return;
      const stage = createStage(ref.current, {
        onReady: () => root.classList.add("stage-ready"),
      });
      if (!stage) {
        root.classList.add("no-webgl");
        return;
      }
      bus.stage = stage;
      stage.setCue(readCue(), true);
    });

    return () => {
      disposed = true;
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      bus.lenis?.destroy();
      bus.lenis = null;
      bus.stage?.dispose();
      bus.stage = null;
    };
  }, []);

  return (
    <div className="stage" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}

/** Bottom cue list: the light plot doubles as section navigation. */
export function CueNav({ cues, label }) {
  const active = useSyncExternalStore(bus.subscribe, bus.getActive, () => 0);
  return (
    <nav className="cuelist" aria-label={label}>
      {cues.map((c, i) => (
        <a
          key={c.id}
          href={`#${c.id}`}
          aria-label={`${c.code} · ${c.label}`}
          aria-current={i === active ? "true" : undefined}
          onClick={(e) => {
            e.preventDefault();
            bus.scrollTo(document.getElementById(c.id));
            history.replaceState(null, "", `#${c.id}`);
          }}
        >
          <b>{c.code}</b>
          <span className="cue-light">{c.light}</span>
          <span className="cue-label">{c.label}</span>
        </a>
      ))}
    </nav>
  );
}

/** In-page anchor that goes through the smooth scroller. */
export function JumpLink({ to, className, children }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        bus.scrollTo(document.getElementById(to));
      }}
    >
      {children}
    </a>
  );
}

/** Hero surface: mouse drag turns the moon (libration). Touch keeps native scroll. */
export function MoonDrag({ children, hint }) {
  const last = useRef(null);
  return (
    <div
      className="moon-drag"
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || e.target.closest("a,button")) return;
        last.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.dataset.dragging = "";
      }}
      onPointerMove={(e) => {
        if (!last.current) return;
        bus.stage?.drag(e.clientX - last.current.x, e.clientY - last.current.y);
        last.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        if (last.current) bus.stage?.release?.();
        last.current = null;
        delete e.currentTarget.dataset.dragging;
      }}
      onPointerCancel={(e) => {
        if (last.current) bus.stage?.release?.();
        last.current = null;
        delete e.currentTarget.dataset.dragging;
      }}
    >
      {children}
      <p className="drag-hint">{hint}</p>
    </div>
  );
}

export function CopyEmail({ email, copy, copied }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1800);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <button
      type="button"
      className="copy"
      onClick={() => navigator.clipboard?.writeText(email).then(() => setDone(true))}
      aria-live="polite"
    >
      {done ? copied : copy}
    </button>
  );
}

/** Live wall clock for the hero meta; renders a stable placeholder on the server. */
export function LocalTime({ zone, locale, city }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const time = now
    ? new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(now)
    : "--:--";
  return <>{city} <time className="num" suppressHydrationWarning>{time}</time></>;
}
