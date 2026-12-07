/**
 * Tiny shared state between the WebGL stage, the smooth scroller and the UI that
 * reacts to the current light cue. Kept outside React so the render loop never
 * triggers re-renders; components subscribe through useSyncExternalStore.
 */
const listeners = new Set();

export const bus = {
  stage: null,
  lenis: null,
  active: 0,
  setActive(i) {
    if (i === this.active) return;
    this.active = i;
    listeners.forEach((l) => l());
  },
  subscribe(l) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  getActive() {
    return bus.active;
  },
  scrollTo(el) {
    if (!el) return;
    if (bus.lenis) bus.lenis.scrollTo(el, { duration: 1.6 });
    else el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  },
};
