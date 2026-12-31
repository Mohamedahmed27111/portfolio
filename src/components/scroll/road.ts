// "How I work": a winding road through the steps, with a car that follows the scroll.
import { clamp, find, findAll } from "./dom";
import { crossing, type Scene } from "./engine";

const NARROW_WIDTH = 652;

export function createRoad() {
  const way = find("#way");
  const base = find<SVGPathElement>("#pbase");
  const driven = find<SVGPathElement>("#pdone");
  const dashes = find<SVGPathElement>("#pdash");
  const car = find<SVGGElement>("#car");
  const stops = findAll("#stops li");
  let length = 0;

  /** Draws the path through the stops. Call again whenever the layout changes. */
  function build() {
    const width = way.clientWidth;
    const height = way.clientHeight;
    const narrow = width < NARROW_WIDTH;
    const middle = narrow ? 30 : width / 2;

    const points = stops.map((stop, i) => {
      const odd = i % 2;
      const x = narrow ? (odd ? 40 : 22) : width / 2 + (odd ? 38 : -38);
      return [x, stop.offsetTop + 56];
    });
    points.unshift([middle, -20]);
    points.push([middle, height + 20]);

    let path = `M${points[0][0]},${points[0][1]}`;
    for (let i = 1; i < points.length; i++) {
      const [fromX, fromY] = points[i - 1];
      const [toX, toY] = points[i];
      const halfway = (fromY + toY) / 2;
      path += ` C${fromX},${halfway} ${toX},${halfway} ${toX},${toY}`;
    }

    [base, driven, dashes].forEach((line) => line.setAttribute("d", path));
    length = base.getTotalLength();
    driven.style.strokeDasharray = String(length);
  }

  /** Puts the car where the road meets a line a little below the middle of the screen. */
  function draw() {
    const box = way.getBoundingClientRect();
    const targetY = clamp(innerHeight * 0.55 - box.top, -20, way.clientHeight + 20);

    // The road only goes downwards, so a binary search finds the distance that reaches targetY.
    let low = 0;
    let high = length;
    for (let i = 0; i < 18; i++) {
      const middle = (low + high) / 2;
      if (base.getPointAtLength(middle).y < targetY) low = middle;
      else high = middle;
    }

    const here = base.getPointAtLength(low);
    const ahead = base.getPointAtLength(Math.min(length, low + 2));
    const behind = base.getPointAtLength(Math.max(0, low - 2));
    const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;

    car.setAttribute("transform", `translate(${here.x} ${here.y}) rotate(${angle})`);
    car.setAttribute("opacity", "1");
    driven.style.strokeDashoffset = String(length - low);
    stops.forEach((stop) => stop.classList.toggle("on", here.y >= stop.offsetTop - 4));
  }

  const scene: Scene = { read: crossing(way), draw };
  return { scene, build };
}
