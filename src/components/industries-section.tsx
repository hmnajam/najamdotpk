"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  INDUSTRIES,
  INDUSTRIES_IMAGE_SRC,
} from "@/components/industries-data";
import IndustryRoller from "@/components/industry-roller";

const AUTOPLAY_MS = 3200;

export default function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0); // Starts on Healthcare & Diagnostics
  const [isVisible, setIsVisible] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const count = INDUSTRIES.length;
  const activeIndustry = INDUSTRIES[((step % count) + count) % count];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => prev + 1);
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [step]);

  return (
    <section
      ref={sectionRef}
      id="industries"
      aria-labelledby="industries-heading"
      className="relative w-full overflow-hidden bg-white pb-24 pt-10 text-[#111111] sm:pb-28 sm:pt-14 lg:pb-32 lg:pt-16"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-16">
        {/* Left Column: Heading, Copy, Vertical Industry Roller, Outlined Pill CTA */}
        <div
          className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] lg:col-span-5 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <h2
            id="industries-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[42px] lg:text-[46px]"
          >
            Industries we serve
          </h2>

          <p className="mt-5 max-w-[490px] text-[15px] font-normal leading-[1.65] text-[#374151] sm:text-[15.5px]">
            We partner with global enterprises across industries to solve
            complex challenges through practical, scalable technology services
            aligned with their business goals, helping them adapt, grow, and
            lead in a fast-changing world.
          </p>

          <IndustryRoller
            industries={INDUSTRIES}
            step={step}
            onShift={(delta) => setStep((prev) => prev + delta)}
          />

          <div className="mt-9">
            <Link
              href={activeIndustry.href}
              className="group inline-flex items-center gap-3 rounded-full border border-[#111111] bg-white px-7 py-3 text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#111111] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#111111] hover:text-white"
            >
              <span>LEARN MORE</span>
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

        {/* Right Column: Editorial Rounded Image Card */}
        <div
          className={`transition-all delay-150 duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] lg:col-span-7 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#f4f2f8] shadow-[0_14px_45px_rgba(15,23,42,0.06)]">
            {imageFailed ? (
              <div
                style={{
                  background:
                    "linear-gradient(135deg, #f5f3fa 0%, #e9dff5 48%, #d8c6ee 100%)",
                }}
                className="absolute inset-0"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={INDUSTRIES_IMAGE_SRC}
                alt="Enterprise professionals collaborating across industries"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
              />
            )}

            {/* Subtle top-left white atmospheric light blend matching reference */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white/50 via-white/15 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
