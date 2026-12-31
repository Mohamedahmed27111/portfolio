// The skill cards stack on top of each other; a covered card shrinks, tilts and darkens.
import { clamp, findAll } from "./dom";
import { heldOn, type Scene } from "./engine";

const FIRST_TOP = 80;
const STEP = 22;

export function cardScenes(shortScreen: MediaQueryList): Scene[] {
  const cards = findAll(".card");
  cards.forEach((card, i) => (card.style.top = `${FIRST_TOP + i * STEP}px`));

  // The last card is never covered.
  return cards.slice(0, -1).map((card, i) => {
    const next = cards[i + 1];
    const tilt = i % 2 ? 1 : -1;

    return {
      read: heldOn(shortScreen, 0, () => {
        const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top - STEP;
        return clamp(1 - gap / card.offsetHeight);
      }),
      draw(covered) {
        card.style.transform = `scale(${1 - covered * 0.06}) rotate(${tilt * covered * 1.6}deg)`;
        card.style.filter = `brightness(${1 - covered * 0.3})`;
      },
    };
  });
}
