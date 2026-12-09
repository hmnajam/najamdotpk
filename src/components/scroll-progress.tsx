"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let current = 0;
    let target = 0;
    let isRunning = false;

    const readTarget = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        target = 0;
        return;
      }
      target = Math.min(1, Math.max(0, window.scrollY / scrollable));
    };

    const tick = () => {
      const diff = target - current;

      if (Math.abs(diff) < 0.0005) {
        current = target;
        if (barRef.current) {
          barRef.current.style.transform = `scale3d(${current}, 1, 1)`;
        }
        isRunning = false;
        return;
      }

      current += diff * 0.14;
      if (barRef.current) {
        barRef.current.style.transform = `scale3d(${current}, 1, 1)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      readTarget();
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    readTarget();
    current = target;
    if (barRef.current) {
      barRef.current.style.transform = `scale3d(${current}, 1, 1)`;
    }

    window.addEventListener("scroll", startLoop, { passive: true });
    window.addEventListener("resize", startLoop, { passive: true });

    const resizeObserver = new ResizeObserver(startLoop);
    resizeObserver.observe(document.body);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", startLoop);
      window.removeEventListener("resize", startLoop);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3px] w-full bg-black/5"
    >
      <div
        ref={barRef}
        style={{ transform: "scale3d(0, 1, 1)" }}
        className="h-full w-full origin-left bg-[#f26522] will-change-transform"
      />
    </div>
  );
}
