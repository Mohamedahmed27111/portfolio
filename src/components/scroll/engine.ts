import { clamp } from "./dom";

/** A part of the page that animates: `read` returns how far along it is (0 to 1), `draw` shows it. */
export type Scene = {
  read: () => number;
  draw: (progress: number) => void;
};

// Each frame a scene moves this fraction of the way to its new position, which smooths the motion.
const EASING = 0.16;
const SETTLED = 0.0006;

export function createEngine(scenes: Scene[]) {
  const states = scenes.map((scene) => ({ scene, value: null as number | null }));
  let frameId = 0;

  function frame() {
    let moving = false;
    for (const state of states) {
      const target = state.scene.read();
      const value =
        state.value === null || Math.abs(target - state.value) < SETTLED
          ? target
          : state.value + (target - state.value) * EASING;
      if (value !== target) moving = true;
      state.value = value;
      state.scene.draw(value);
    }
    frameId = moving ? requestAnimationFrame(frame) : 0;
  }

  return {
    kick() {
      if (!frameId) frameId = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(frameId);
    },
  };
}

/** Progress through a tall section whose content stays pinned to the screen. */
export const pinned = (section: Element) => () => {
  const box = section.getBoundingClientRect();
  return clamp(-box.top / Math.max(1, box.height - innerHeight));
};

/** Progress of an element coming up from the bottom of the screen. */
export const entering = (element: Element) => () =>
  clamp((innerHeight - element.getBoundingClientRect().top) / innerHeight);

/** Progress of an element crossing the whole screen. */
export const crossing = (element: Element) => () => {
  const box = element.getBoundingClientRect();
  return clamp((innerHeight - box.top) / (innerHeight + box.height));
};

/** On short screens nothing is pinned, so the scene is held at one fixed point. */
export const heldOn = (shortScreen: MediaQueryList, progress: number, read: () => number) => () =>
  shortScreen.matches ? progress : read();
