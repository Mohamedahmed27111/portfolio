// The opening screen, the sentence that lights up, and the moving band of names.
import { clamp, find, findAll, smoothstep } from "./dom";
import { crossing, heldOn, pinned, type Scene } from "./engine";

const DIM = 0.13;

export function heroScene(shortScreen: MediaQueryList): Scene {
  const nameWords = findAll(".name span");
  const actions = find(".hero .acts");
  const fading = [find(".hero .sub"), actions];
  const flash = find(".flash");
  const road = find(".road");

  return {
    read: heldOn(shortScreen, 0, pinned(find(".hero"))),
    draw(progress) {
      // The two halves of the name slide apart and grow.
      const spread = smoothstep(clamp((progress - 0.04) / 0.8));
      nameWords.forEach((word, i) => {
        const side = i < nameWords.length / 2 ? -1 : 1;
        word.style.transform = `translateX(${side * spread * 48}vw) scale(${1 + spread * 0.7})`;
      });
      fading.forEach((element) => {
        element.style.opacity = String(1 - clamp(progress / 0.2));
        element.style.transform = `translateY(${progress * 200}px)`;
      });
      actions.style.visibility = progress > 0.2 ? "hidden" : "";
      road.style.setProperty("--dash", `${progress * 1800}px`);
      flash.style.opacity = String(clamp((progress - 0.36) / 0.46));
    },
  };
}

export function statementScene(shortScreen: MediaQueryList): Scene {
  const words = findAll("#say .w");
  words.forEach((word) => (word.style.opacity = String(DIM)));
  // The highlighted phrase is optional in content.ts.
  const mark = document.querySelector<HTMLElement>("#say .mark");

  return {
    read: heldOn(shortScreen, 1, pinned(find(".say"))),
    draw(progress) {
      const lit = clamp(progress / 0.8) * words.length;
      words.forEach((word, i) => (word.style.opacity = String(DIM + (1 - DIM) * clamp(lit - i))));
      mark?.style.setProperty("--m", `${clamp((progress - 0.7) / 0.2) * 100}%`);
    },
  };
}

export function bandScene(): Scene {
  const row = find(".row");
  return {
    read: crossing(find(".strip")),
    draw: (progress) => (row.style.transform = `translateX(${-progress * 800}px)`),
  };
}
