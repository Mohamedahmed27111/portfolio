import { cardScenes } from "./cards";
import { closingScene, timelineScene } from "./closing";
import { createEngine } from "./engine";
import { bandScene, heroScene, statementScene } from "./intro";
import { createProjects } from "./projects";
import { createRoad } from "./road";

/** Starts every scroll animation and returns a function that stops them. */
export function startScrollAnimations() {
  const root = document.documentElement;
  root.classList.add("motion");
  const listeners = new AbortController();
  const { signal } = listeners;
  // Too short for pinned screens (a phone held sideways): globals.css lays the page out flat.
  const shortScreen = matchMedia("(max-height: 500px)");

  const road = createRoad();
  const projects = createProjects(shortScreen, signal);
  const engine = createEngine([
    heroScene(shortScreen),
    statementScene(shortScreen),
    bandScene(),
    ...cardScenes(shortScreen),
    road.scene,
    projects.scene,
    timelineScene(),
    closingScene(),
  ]);

  let width = 0;
  let height = 0;
  function measure() {
    width = innerWidth;
    height = innerHeight;
    projects.measure();
    road.build();
    engine.kick();
  }

  measure();
  addEventListener("scroll", engine.kick, { passive: true, signal });
  // A phone's address bar showing or hiding is not a reason to lay the page out again.
  addEventListener(
    "resize",
    () => (innerWidth !== width || Math.abs(innerHeight - height) > 120 ? measure() : engine.kick()),
    { signal },
  );
  addEventListener("load", measure, { signal });
  document.fonts?.ready.then(() => !signal.aborted && measure());

  return () => {
    listeners.abort();
    engine.stop();
    root.classList.remove("motion");
  };
}
