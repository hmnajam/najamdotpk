"use client";

import { useEffect, useRef, useState } from "react";
import { GLOBAL_STATS } from "@/components/global-data";
import WorldMap from "@/components/world-map";

export default function GlobalPresenceSection() {
  const sectionRef = useRef<HTMLElement>(null);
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
      { threshold: 0.14 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="global-presence"
      aria-labelledby="global-heading"
      className="relative w-full overflow-hidden bg-[#16151a] py-24 text-white sm:py-32"
    >
      {/* Subtle top violet accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#7c63ff] via-[#a78bfa] to-[#7c63ff]/70"
      />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left Column: Clean World Map */}
        <div className="lg:col-span-7">
          <WorldMap isVisible={isVisible} />
        </div>

        {/* Right Column: "We serve globally" + Highlights */}
        <div className="lg:col-span-5">
          <div
            className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <h2
              id="global-heading"
              className="text-[36px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#c4b5fd] sm:text-[42px] lg:text-[46px]"
            >
              We serve globally
            </h2>

            <p className="mt-3 max-w-[400px] text-[14.5px] font-normal leading-[1.6] text-white/75 sm:text-[15.5px]">
              Delivering AI-native products, cloud platforms, and scalable
              engineering to ambitious teams worldwide.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-8">
            {GLOBAL_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                style={{ transitionDelay: `${140 + idx * 100}ms` }}
                className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >
                <div className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#c4b5fd] sm:text-[34px]">
                  {stat.title}
                </div>
                <p className="mt-1.5 max-w-[340px] text-[14px] leading-[1.55] text-white/75 sm:text-[14.5px]">
                  {stat.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
