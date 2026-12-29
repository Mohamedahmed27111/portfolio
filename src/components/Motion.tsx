"use client";

import { useEffect, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const $ = <T extends Element = HTMLElement>(s: string, p: ParentNode = document) => p.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, p: ParentNode = document) => [...p.querySelectorAll<T>(s)];

// All scroll animations. Returns a function that removes them.
function start() {
  const root = document.documentElement;
  root.classList.add("motion");
  const off = new AbortController();
  const { signal } = off;
  // Too short for pinned screens (a phone held sideways): globals.css lays the page out flat.
  const shortScreen = matchMedia("(max-height: 560px)");

  const words = $$("#say .w");
  words.forEach((w) => (w.style.opacity = ".13"));
  const mark = $("#say .mark");

  const hero = $(".hero");
  const heroName = $$(".name span");
  const wrap = $(".platewrap");
  const sub = $(".hero .sub");
  const acts = $(".hero .acts");
  const flash = $(".flash");
  const road = $(".road");
  const plate = $(".plate");
  const more = $(".more");
  const track = $("#track");
  let plateShift = 0;
  let travel = 0;

  /* road through any number of stops */
  const way = $("#way");
  const base = $<SVGPathElement>("#pbase");
  const done = $<SVGPathElement>("#pdone");
  const dashed = $<SVGPathElement>("#pdash");
  const car = $<SVGGElement>("#car");
  const stops = $$("#stops li");
  let len = 0;

  function buildRoad() {
    const W = way.clientWidth;
    const H = way.clientHeight;
    const narrow = W < 652;
    const pts = stops.map((li, i) => [narrow ? (i % 2 ? 40 : 22) : W / 2 + (i % 2 ? 38 : -38), li.offsetTop + 56]);
    pts.unshift([narrow ? 30 : W / 2, -20]);
    pts.push([narrow ? 30 : W / 2, H + 20]);
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      const m = (y0 + y1) / 2;
      d += ` C${x0},${m} ${x1},${m} ${x1},${y1}`;
    }
    [base, done, dashed].forEach((p) => p.setAttribute("d", d));
    len = base.getTotalLength();
    done.style.strokeDasharray = String(len);
  }

  function drive() {
    const r = way.getBoundingClientRect();
    const target = clamp(innerHeight * 0.55 - r.top, -20, way.clientHeight + 20);
    let lo = 0;
    let hi = len;
    for (let i = 0; i < 18; i++) {
      const m = (lo + hi) / 2;
      if (base.getPointAtLength(m).y < target) lo = m;
      else hi = m;
    }
    const p = base.getPointAtLength(lo);
    const q = base.getPointAtLength(Math.min(len, lo + 2));
    const o = base.getPointAtLength(Math.max(0, lo - 2));
    car.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${(Math.atan2(q.y - o.y, q.x - o.x) * 180) / Math.PI})`);
    car.setAttribute("opacity", "1");
    done.style.strokeDashoffset = String(len - lo);
    stops.forEach((li) => li.classList.toggle("on", p.y >= li.offsetTop - 4));
  }

  /* scenes: smoothed scroll progress 0..1 */
  const pinned = (e: Element) => () => {
    const r = e.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height - innerHeight));
  };
  const enter = (e: Element) => () => clamp((innerHeight - e.getBoundingClientRect().top) / innerHeight);
  const through = (e: Element) => () => {
    const r = e.getBoundingClientRect();
    return clamp((innerHeight - r.top) / (innerHeight + r.height));
  };
  type Scene = { get: () => number; draw: (v: number) => void; v: number | null };
  const scenes: Scene[] = [];
  const scene = (get: Scene["get"], draw: Scene["draw"]) => scenes.push({ get, draw, v: null });
  // on short screens a pinned scene stays at one fixed point
  const unless = (still: number, get: () => number) => () => (shortScreen.matches ? still : get());

  scene(unless(0, pinned(hero)), (p) => {
    const a = ease(clamp(p / 0.42));
    const z = clamp((p - 0.34) / 0.52);
    heroName.forEach((s, i) => (s.style.transform = `translateX(${(i < heroName.length / 2 ? -1 : 1) * a * 70}vw)`));
    wrap.style.transform = `translateY(${plateShift * a}px) scale(${1 + a * 0.18 + z * z * z * 13})`;
    [sub, acts].forEach((e) => {
      e.style.opacity = String(1 - clamp(p / 0.2));
      e.style.transform = `translateY(${p * 200}px)`;
    });
    acts.style.visibility = p > 0.2 ? "hidden" : "";
    road.style.setProperty("--dash", `${p * 1800}px`);
    flash.style.opacity = String(clamp((p - 0.64) / 0.22));
  });
  scene(unless(1, pinned($(".say"))), (p) => {
    const lit = clamp(p / 0.8) * words.length;
    words.forEach((w, i) => (w.style.opacity = String(0.13 + 0.87 * clamp(lit - i))));
    mark?.style.setProperty("--m", `${clamp((p - 0.7) / 0.2) * 100}%`);
  });
  const row = $(".row");
  scene(through($(".strip")), (p) => (row.style.transform = `translateX(${-p * 800}px)`));

  const cards = $$(".card");
  cards.forEach((c, i) => (c.style.top = `${80 + i * 22}px`));
  cards.slice(0, -1).forEach((c, i) => {
    const next = cards[i + 1];
    scene(
      unless(0, () => clamp(1 - (next.getBoundingClientRect().top - c.getBoundingClientRect().top - 22) / c.offsetHeight)),
      (o) => {
        c.style.transform = `scale(${1 - o * 0.06}) rotate(${(i % 2 ? 1 : -1) * o * 1.6}deg)`;
        c.style.filter = `brightness(${1 - o * 0.3})`;
      },
    );
  });
  scene(through(way), drive);

  scene(unless(0, pinned(more)), (p) => (track.style.transform = `translateX(${-clamp((p - 0.05) / 0.9) * travel}px)`));
  /* keyboard: bring the focused project into view */
  track.addEventListener(
    "focusin",
    (e) => {
      const target = e.target as HTMLElement;
      if (shortScreen.matches || !target.matches(":focus-visible")) return;
      const card = target.closest<HTMLElement>(".panel");
      const first = track.firstElementChild as HTMLElement | null;
      if (!card || !first) return;
      const x = clamp(card.offsetLeft - first.offsetLeft, 0, travel);
      const top = more.offsetTop + (0.05 + 0.9 * (x / Math.max(1, travel))) * (more.offsetHeight - innerHeight);
      scrollTo({ top, behavior: "instant" });
    },
    { signal },
  );

  const line = $("#line");
  const fill = $("#fill");
  const jobs = $$(".job");
  scene(
    () => clamp((innerHeight * 0.62 - line.getBoundingClientRect().top) / line.offsetHeight),
    (p) => {
      fill.style.transform = `scaleY(${p})`;
      jobs.forEach((j) => j.classList.toggle("on", p * line.offsetHeight >= j.offsetTop + 6));
    },
  );
  const big = $("#big");
  scene(enter($("#contact")), (e) => {
    big.style.transform = `scale(${0.35 + 0.65 * ease(e)}) rotate(${(1 - e) * -9}deg)`;
    big.style.setProperty("--w", String(75 + 25 * e));
  });

  let frameId = 0;
  function frame() {
    let moving = false;
    for (const s of scenes) {
      const t = s.get();
      const v = s.v === null || Math.abs(t - s.v) < 0.0006 ? t : s.v + (t - s.v) * 0.16;
      if (v !== t) moving = true;
      s.v = v;
      s.draw(v);
    }
    frameId = moving ? requestAnimationFrame(frame) : 0;
  }
  const kick = () => {
    if (!frameId) frameId = requestAnimationFrame(frame);
  };

  let width = 0;
  let height = 0;
  function measure() {
    width = innerWidth;
    height = innerHeight;
    wrap.style.transform = "";
    plateShift = height / 2 - (wrap.offsetTop + wrap.offsetHeight / 2);
    travel = Math.max(0, track.scrollWidth - root.clientWidth);
    more.style.height = `${travel * 0.75 + height}px`;
    buildRoad();
    kick();
  }
  measure();
  addEventListener("scroll", kick, { passive: true, signal });
  // A phone's address bar showing or hiding is not a reason to lay the page out again.
  addEventListener("resize", () => (innerWidth !== width || Math.abs(innerHeight - height) > 120 ? measure() : kick()), { signal });
  addEventListener("load", measure, { signal });
  document.fonts?.ready.then(() => !signal.aborted && measure());

  addEventListener(
    "pointermove",
    (e) => {
      if (scrollY > innerHeight * 0.3 || e.pointerType === "touch") return;
      plate.style.setProperty("--ry", `${(e.clientX / innerWidth - 0.5) * 22}deg`);
      plate.style.setProperty("--rx", `${(0.5 - e.clientY / innerHeight) * 16}deg`);
    },
    { passive: true, signal },
  );

  return () => {
    off.abort();
    cancelAnimationFrame(frameId);
    root.classList.remove("motion");
  };
}

export default function Motion() {
  // People who ask their device for less motion get a still page and a button.
  const [offer, setOffer] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const bar = $(".drive b");
    const progress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${clamp(scrollY / Math.max(1, max))})`;
    };
    addEventListener("scroll", progress, { passive: true });
    progress();
    return () => removeEventListener("scroll", progress);
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches && !allowed) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOffer(true);
      return;
    }
    return start();
  }, [allowed]);

  if (!offer || allowed) return null;
  return (
    <button
      className="btn"
      id="play"
      type="button"
      onClick={() => {
        scrollTo({ top: 0, behavior: "instant" });
        setAllowed(true);
      }}
    >
      Play the animations
    </button>
  );
}
