// The timeline that fills as you read, and the big closing heading.
import { clamp, find, findAll, smoothstep } from "./dom";
import { entering, type Scene } from "./engine";

export function timelineScene(): Scene {
  const line = find("#line");
  const fill = find("#fill");
  const jobs = findAll(".job");

  return {
    read: () => clamp((innerHeight * 0.62 - line.getBoundingClientRect().top) / line.offsetHeight),
    draw(progress) {
      fill.style.transform = `scaleY(${progress})`;
      jobs.forEach((job) => job.classList.toggle("on", progress * line.offsetHeight >= job.offsetTop + 6));
    },
  };
}

export function closingScene(): Scene {
  const heading = find("#big");

  return {
    read: entering(find("#contact")),
    draw(progress) {
      const scale = 0.35 + 0.65 * smoothstep(progress);
      heading.style.transform = `scale(${scale}) rotate(${(1 - progress) * -9}deg)`;
      heading.style.setProperty("--w", String(75 + 25 * progress));
    },
  };
}
