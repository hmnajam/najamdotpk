"use client";

import { useEffect, useRef, useState } from "react";
import StatCard, { type StatItem } from "@/components/stat-card";

const STATS: StatItem[] = [
  {
    id: "years",
    value: 49,
    suffix: "+",
    lines: ["Years of continual", "excellence"],
  },
  {
    id: "changemakers",
    value: 8500,
    suffix: "+",
    lines: ["Change makers driving", "revolution"],
  },
  {
    id: "countries",
    value: 16,
    suffix: "+",
    lines: ["Countries with our presence", "and clientele"],
  },
  {
    id: "clients",
    value: 300,
    suffix: "+",
    lines: ["Active clients across", "the globe"],
  },
];

export default function AiAdvantageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let currentX = 0;
    let targetX = 0;
    let isRunning = false;

    const computeTarget = () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) return;

      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - window.innerHeight;
      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth);

      if (scrollableDistance <= 0 || maxTranslate <= 0) {
        targetX = 0;
        return;
      }

      const rawProgress = Math.min(
        1,
        Math.max(0, -rect.top / scrollableDistance)
      );

      // Gentle hold at start & end, then smooth S-curve easing across travel
      const linearProgress = Math.min(
        1,
        Math.max(0, (rawProgress - 0.08) / 0.84)
      );
      const easedProgress =
        linearProgress < 0.5
          ? 2 * linearProgress * linearProgress
          : 1 - Math.pow(-2 * linearProgress + 2, 2) / 2;

      targetX = easedProgress * maxTranslate;
    };

    const tick = () => {
      const diff = targetX - currentX;

      if (Math.abs(diff) < 0.15) {
        currentX = targetX;
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(-${currentX.toFixed(2)}px, 0, 0)`;
        }
        isRunning = false;
        return;
      }

      // Weighted inertia smoothing (removes discrete mousewheel stepping)
      currentX += diff * 0.085;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${currentX.toFixed(2)}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      computeTarget();
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentX = targetX;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${currentX.toFixed(2)}px, 0, 0)`;
    }

    window.addEventListener("scroll", startLoop, { passive: true });
    window.addEventListener("resize", startLoop, { passive: true });

    const resizeObserver = new ResizeObserver(startLoop);
    if (viewportRef.current) resizeObserver.observe(viewportRef.current);
    if (trackRef.current) resizeObserver.observe(trackRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", startLoop);
      window.removeEventListener("resize", startLoop);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="ai-advantage-heading"
      className="relative h-[220vh] w-full bg-white text-[#111111]"
    >
      <div className="sticky top-0 flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white py-24 pt-[110px]">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          {/* Heading & Intro */}
          <div className="max-w-[680px]">
            <h2
              id="ai-advantage-heading"
              className={`text-[34px] font-bold leading-[1.15] tracking-[-0.025em] text-[#111111] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[44px] lg:text-[52px] ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-7 opacity-0"
              }`}
            >
              <span className="block">From digital change to</span>
              <span className="block">AI-powered advantage</span>
            </h2>

            <p
              className={`mt-5 text-[15px] font-normal leading-[1.65] text-[#4b5563] transition-all delay-150 duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[16px] ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              We help enterprises reimagine how they work, serve, and grow with
              AI-led transformation that turns complexity into clarity and
              ambition into measurable progress.
            </p>
          </div>

          {/* Scroll-driven horizontal stats track */}
          <div ref={viewportRef} className="mt-16 overflow-hidden sm:mt-20">
            <div
              ref={trackRef}
              style={{ transform: "translate3d(0, 0, 0)" }}
              className="flex gap-8 will-change-transform lg:gap-12"
            >
              {STATS.map((stat, index) => (
                <StatCard
                  key={stat.id}
                  stat={stat}
                  animate={isVisible}
                  delayMs={index * 120}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
