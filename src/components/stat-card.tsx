"use client";

import { useEffect, useState } from "react";

export type StatItem = {
  id: string;
  value: number;
  suffix?: string;
  lines: string[];
};

type StatCardProps = {
  stat: StatItem;
  animate: boolean;
  delayMs?: number;
};

export default function StatCard({
  stat,
  animate,
  delayMs = 0,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!animate) return;

    let rafId = 0;
    let startTime: number | null = null;
    const duration = 1600;

    const timeoutId = setTimeout(() => {
      const step = (timestamp: number) => {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const t = Math.min(1, elapsed / duration);
        // Smooth quartic ease-out for silky deceleration
        const eased = 1 - Math.pow(1 - t, 4);

        setDisplayValue(Math.round(eased * stat.value));

        if (t < 1) {
          rafId = requestAnimationFrame(step);
        }
      };

      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [animate, stat.value, delayMs]);

  return (
    <article className="w-[82vw] shrink-0 sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-6rem)/3)]">
      {/* Purple top divider bar */}
      <div className="mb-9 h-[2.5px] w-[72%] max-w-[235px] overflow-hidden bg-transparent">
        <div
          style={{ transitionDelay: `${delayMs}ms` }}
          className={`h-full w-full origin-left bg-[#8b3dff] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            animate ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>

      {/* Animated purple metric */}
      <div
        style={{ transitionDelay: `${delayMs + 90}ms` }}
        className={`tabular-nums text-[56px] font-light leading-none tracking-[-0.025em] text-[#7b2fb3] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[66px] lg:text-[74px] ${
          animate ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {displayValue}
        {stat.suffix ?? ""}
      </div>

      {/* Stat description */}
      <p
        style={{ transitionDelay: `${delayMs + 170}ms` }}
        className={`mt-5 text-[20px] font-light leading-[1.35] tracking-[-0.015em] text-[#111111] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[23px] lg:text-[26px] ${
          animate ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {stat.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
    </article>
  );
}
