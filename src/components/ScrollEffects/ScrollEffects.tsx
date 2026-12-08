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
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      return;
    }

    const counters = new Map<Element, { to: number; suffix: string }>();
    const countFrames = new Map<HTMLElement, number>();
    document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      counters.set(el, { to: Number(el.dataset.count), suffix: el.dataset.suffix ?? "" });
    });

    const countUp = (el: HTMLElement, to: number, suffix: string) => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(to * eased)}${suffix}`;
        if (t < 1) countFrames.set(el, requestAnimationFrame(tick));
        else countFrames.delete(el);
      };
      countFrames.set(el, requestAnimationFrame(tick));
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
      { threshold: 0.01, rootMargin: "0px 0px -10% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    counters.forEach((_, el) => io.observe(el));
    document.documentElement.classList.add("reveal-ready");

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

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      io.disconnect();
      countFrames.forEach((frame, el) => {
        cancelAnimationFrame(frame);
        const counter = counters.get(el);
        if (counter) el.textContent = `${counter.to}${counter.suffix}`;
      });
      countFrames.clear();
      document.documentElement.classList.remove("reveal-ready");
      reveals.forEach((el) => el.setAttribute("data-in", ""));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
    motionPreference.addEventListener("change", onMotionPreferenceChange);

    return () => {
      io.disconnect();
      document.documentElement.classList.remove("reveal-ready");
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
