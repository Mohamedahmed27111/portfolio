// The page is rendered on the server. These helpers find its elements after load so the
// scroll animations can move them. React never re-renders the elements they change.

export function find<T extends Element = HTMLElement>(selector: string, parent: ParentNode = document): T {
  const element = parent.querySelector<T>(selector);
  if (!element) throw new Error(`Scroll animations: nothing matches "${selector}"`);
  return element;
}

export function findAll<T extends Element = HTMLElement>(selector: string, parent: ParentNode = document): T[] {
  return [...parent.querySelectorAll<T>(selector)];
}

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** Eases a 0 to 1 value so it starts and ends gently. */
export const smoothstep = (t: number) => t * t * (3 - 2 * t);
