"use client";

import { useEffect, useRef, useState } from "react";

// Slowly drifting fifths. Each partial swells at a slightly different rate.
function makePad() {
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);
  [110, 164.81, 220.35, 277.18, 329.63, 493.88, 659.25].forEach((hz, i) => {
    const tone = context.createOscillator();
    const amp = context.createGain();
    const lfo = context.createOscillator();
    const depth = context.createGain();
    tone.frequency.value = hz;
    amp.gain.value = .05 / (1 + i * .55);
    lfo.frequency.value = .035 + i * .012;
    depth.gain.value = amp.gain.value * .92;
    lfo.connect(depth).connect(amp.gain);
    tone.connect(amp).connect(master);
    tone.start();
    lfo.start();
  });
  return { context, master };
}

export function Ambience({ labels }) {
  const pad = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => () => { pad.current?.context.close(); }, []);
  useEffect(() => {
    if (!pad.current) return;
    const { context, master } = pad.current;
    const sync = () => {
      if (document.hidden) context.suspend();
      else if (on) context.resume();
    };
    master.gain.setTargetAtTime(on ? .6 : 0, context.currentTime, on ? .6 : .09);
    const timer = !on && setTimeout(() => context.suspend(), 600);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [on]);
  return (
    <button type="button" className="sound" aria-pressed={on} onClick={() => {
      if (!on) {
        pad.current ??= makePad();
        pad.current.context.resume();
      }
      setOn(!on);
    }}>
      <span aria-hidden="true">{[5, 11, 18, 9, 14, 7, 4].map((height, i) => (
        <i key={i} style={{ height, animationDelay: -i * .23 + "s" }} />
      ))}</span>
      {labels[+on]}
    </button>
  );
}
