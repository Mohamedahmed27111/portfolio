"use client";

import { useEffect } from "react";

/**
 * One place for all scroll behaviour:
 *  - [data-reveal]      adds data-in when the element scrolls into view
 *  - [data-count]       counts a number up when it scrolls into view
 *  - [data-progress]    sets --p (0 to 1) as the element moves through the viewport
 *                       "fill": 0 when it enters, 1 when its bottom passes ~70% of the screen
 *                       "leave": 0 at the top of the page, 1 once it has scrolled away
 */
export default function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (reduce) {
      reveals.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }

    const counters = new Map<Element, { to: number; suffix: string }>();
    document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      counters.set(el, { to: Number(el.dataset.count), suffix: el.dataset.suffix ?? "" });
      el.textContent = `0${el.dataset.suffix ?? ""}`;
    });

    const countUp = (el: HTMLElement, to: number, suffix: string) => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(to * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.setAttribute("data-in", "");
          const counter = counters.get(el);
          if (counter) countUp(el, counter.to, counter.suffix);
          io.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    counters.forEach((_, el) => io.observe(el));

    const tracked = document.querySelectorAll<HTMLElement>("[data-progress]");
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      tracked.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p =
          el.dataset.progress === "leave"
            ? -r.top / r.height
            : (vh * 0.7 - r.top) / r.height;
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
