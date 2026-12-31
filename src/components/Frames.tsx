"use client";

import Image from "next/image";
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
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(max-width: 1100px) 92vw, 960px"
            quality={85}
            // The first picture loads with the page so a project is never blank as it slides in.
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority="low"
            className={i === current ? "on" : ""}
          />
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
