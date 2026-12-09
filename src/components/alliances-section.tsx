"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AllianceTile from "@/components/alliance-tile";
import { ALLIANCES } from "@/components/alliances-data";

export default function AlliancesSection() {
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
      id="about-partnerships"
      aria-labelledby="alliances-heading"
      className="relative w-full overflow-hidden bg-[#f7f7f8] py-24 text-[#111111] sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left Column: Heading, Intro & Outlined Pill CTA */}
        <div
          className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] lg:col-span-5 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <h2
            id="alliances-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[42px] lg:text-[46px]"
          >
            <span className="block">Built on strong</span>
            <span className="block">technology alliances</span>
          </h2>

          <p className="mt-5 max-w-[460px] text-[15px] font-normal leading-[1.65] text-[#374151] sm:text-[15.5px]">
            We partner with the world&apos;s leading technology providers to
            deliver high-impact services that help enterprises transform, scale,
            and create lasting business value.
          </p>

          <div className="mt-9">
            <Link
              href="#partners"
              className="group inline-flex items-center gap-3 rounded-full border border-[#111111] bg-transparent px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#111111] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#111111] hover:text-white"
            >
              <span>VIEW ALL PARTNERS</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
              >
                <path d="M3 8h10" />
                <path d="M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right Column: 3x3 Crisp White Logo Tiles Grid */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
            {ALLIANCES.map((alliance, index) => (
              <AllianceTile
                key={alliance.id}
                alliance={alliance}
                isVisible={isVisible}
                delayMs={80 + index * 55}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
