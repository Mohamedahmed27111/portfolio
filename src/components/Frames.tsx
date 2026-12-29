"use client";

import { useEffect, useRef, useState } from "react";
import type { Picture } from "@/content";

// One picture, or a slideshow when a project has several.
export default function Frames({ images }: { images: Picture[] }) {
  const [current, setCurrent] = useState(0);
  const held = useRef(false);

  useEffect(() => {
    if (images.length < 2) return;
    const timer = window.setInterval(() => {
      if (held.current || !document.documentElement.classList.contains("motion")) return;
      setCurrent((i) => (i + 1) % images.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <div
      className="media"
      onPointerEnter={() => (held.current = true)}
      onPointerLeave={() => (held.current = false)}
    >
      <div className="frames">
        {images.map((img, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={img.src} src={img.src} alt={img.alt} className={i === current ? "on" : ""} />
        ))}
      </div>
      {images.length > 1 && (
        <div className="dots">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Show picture ${i + 1} of ${images.length}`}
              aria-pressed={i === current}
              onClick={() => {
                held.current = true;
                setCurrent(i);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
