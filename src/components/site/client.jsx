"use client";

import { useEffect, useRef, useState } from "react";
import { Ambience } from "./Ambience";

export function Navigation({ cues, label }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    const nav = toggle.current.closest("nav");
    const dismiss = e => {
      if (!nav.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    const sections = cues.map(cue => document.getElementById(cue.id));
    const header = toggle.current.closest("header");
    function update() {
      header.classList.toggle("scrolled", window.scrollY > 28);
      const section = sections.findLast(el => el.getBoundingClientRect().top <= innerHeight * .38);
      setCurrent(section?.id ?? "");
    }
    const close = () => setOpen(false);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("resize", close);
    };
  }, [cues]);

  return (
    <nav className="navigation" aria-label={label} onKeyDown={e => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current.focus();
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <button ref={toggle} className="menu" type="button" aria-label={label} aria-expanded={open}
        aria-controls="sections" onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <div id="sections">
        {cues.map(c => (
          <a key={c.id} href={`#${c.id}`} aria-current={current === c.id ? "location" : undefined}
            onClick={() => setOpen(false)}>{c.label}</a>
        ))}
      </div>
    </nav>
  );
}

function Stars() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      let seed = 2026;
      const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < w * h / 1150; i++) {
        const x = random() * w, y = random() * h;
        const r = .26 + Math.pow(random(), 5) * .95;
        ctx.fillStyle = i % 4 ? "#fffaf2" : "#ffc5a1";
        ctx.globalAlpha = .18 + random() * .72;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        if (r > 1.09) {
          ctx.globalAlpha *= .32;
          ctx.fillRect(x - .4, y - 3.5, .8, 7);
          ctx.fillRect(x - 3.5, y - .4, 7, .8);
        }
      }
    });
    resize.observe(canvas);
    return () => resize.disconnect();
  }, []);
  return <canvas className="stars" ref={ref} aria-hidden="true" />;
}

function Moon({ paused, hint }) {
  const ref = useRef(null);
  const scene = useRef(null);
  const drag = useRef(null);
  const isPaused = useRef(paused);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    import("@/stage/scene").then(({ createMoon }) => {
      if (!mounted) return;
      scene.current = createMoon(ref.current, setReady);
      scene.current?.pause(isPaused.current);
    }).catch(() => setReady(false));
    return () => {
      mounted = false;
      scene.current?.dispose();
    };
  }, []);
  useEffect(() => {
    isPaused.current = paused;
    scene.current?.pause(paused);
  }, [paused]);

  function move(e) {
    const last = drag.current;
    if (!last || last.id !== e.pointerId) return;
    const dx = e.clientX - last.x, dy = e.clientY - last.y;
    if (!last.moved && Math.hypot(dx, dy) < 4) return;
    const width = e.currentTarget.clientWidth;
    const speed = dx * 1000 / (width * Math.max(8, e.timeStamp - last.time));
    scene.current.spin(dx / width, dy / width);
    drag.current = { id: last.id, x: e.clientX, y: e.clientY, speed, time: e.timeStamp, moved: true };
  }

  return (
    <div className="lunar">
      <div className="orbit back" />
      <button className="moon" disabled={!ready} aria-label={hint} type="button"
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          scene.current.spin(0, 0);
          drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp };
        }}
        onPointerMove={move}
        onPointerUp={e => {
          const last = drag.current;
          if (last?.id !== e.pointerId) return;
          if (last.moved && e.timeStamp - last.time < 90) scene.current.release(last.speed);
          last.id = null;
        }}
        onPointerCancel={() => { drag.current = null; }}
        onKeyDown={e => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            scene.current.spin(e.key === "ArrowLeft" ? -.06 : .06, 0);
          }
        }}
        onClick={e => { if (!e.detail || !drag.current?.moved) scene.current.next(); }}>
        <canvas ref={ref} aria-hidden="true" />
        <span className="hint" aria-hidden="true">{hint}</span>
      </button>
      <div className="orbit front" />
    </div>
  );
}

export function Sky({ hero }) {
  const [paused, setPaused] = useState(false);
  const sky = useRef(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(reduce.matches);
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused) return;
    const target = sky.current;
    const move = e => {
      if (e.pointerType !== "mouse" || scrollY > innerHeight) return;
      target.style.setProperty("--x", (e.clientX / innerWidth - .5) * 24 + "px");
      target.style.setProperty("--y", (e.clientY / innerHeight - .5) * 18 + "px");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [paused]);

  return (
    <>
      <div className="sky" ref={sky} data-paused={paused}>
        <div className="landscape" />
        <Stars />
        <div className="meteor" />
        <Moon paused={paused} hint={hero.dragHint} />
      </div>
      <div className="controls">
        <Ambience labels={hero.sound} />
        <button className="motion" type="button" aria-label={hero.motion[+paused]} title={hero.motion[+paused]}
          onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2 14 8 4 14Z" : "M4 2h2.5v12H4zm5.5 0H12v12H9.5z"}/>
          </svg>
        </button>
      </div>
    </>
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
