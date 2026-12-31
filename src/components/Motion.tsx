"use client";

import { useEffect, useState } from "react";
import { clamp, find } from "./scroll/dom";
import { startScrollAnimations } from "./scroll/start";

export default function Motion() {
  // People who ask their device for less motion get a still page and a button.
  const [offer, setOffer] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const bar = find(".drive b");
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
    return startScrollAnimations();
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
