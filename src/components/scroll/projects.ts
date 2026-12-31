// "Things I've built": scrolling down moves the project panels sideways.
import { clamp, find } from "./dom";
import { heldOn, pinned, type Scene } from "./engine";

// The panels start moving after 5% of the section and arrive at 95%.
const START = 0.05;
const SPAN = 0.9;
const SCROLL_PER_PIXEL = 0.75;

export function createProjects(shortScreen: MediaQueryList, signal: AbortSignal) {
  const section = find(".more");
  const track = find("#track");
  let travel = 0;

  function measure() {
    travel = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    section.style.height = `${travel * SCROLL_PER_PIXEL + innerHeight}px`;
  }

  // Keyboard users: scroll to the project that has just been focused.
  track.addEventListener(
    "focusin",
    (event) => {
      const target = event.target as HTMLElement;
      if (shortScreen.matches || !target.matches(":focus-visible")) return;

      const panel = target.closest<HTMLElement>(".panel");
      const first = track.firstElementChild as HTMLElement | null;
      if (!panel || !first) return;

      const offset = clamp(panel.offsetLeft - first.offsetLeft, 0, travel);
      const progress = START + SPAN * (offset / Math.max(1, travel));
      const top = section.offsetTop + progress * (section.offsetHeight - innerHeight);
      scrollTo({ top, behavior: "instant" });
    },
    { signal },
  );

  const scene: Scene = {
    read: heldOn(shortScreen, 0, pinned(section)),
    draw: (progress) => (track.style.transform = `translateX(${-clamp((progress - START) / SPAN) * travel}px)`),
  };
  return { scene, measure };
}
