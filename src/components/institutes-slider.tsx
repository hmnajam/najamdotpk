"use client";

import { useCallback, useEffect, useState } from "react";
import CarouselControls from "@/components/carousel-controls";
import InstituteCard from "@/components/institute-card";
import { INSTITUTES } from "@/components/institutes-data";

const AUTOPLAY_MS = 2800;
const VISIBLE_OFFSETS = [-3, -2, -1, 0, 1, 2, 3];

export default function InstitutesSlider() {
  const [step, setStep] = useState(0);
  const [slotSpacing, setSlotSpacing] = useState(250);

  const count = INSTITUTES.length;

  const goNext = useCallback(() => {
    setStep((prev) => prev + 1);
  }, []);

  const goPrev = useCallback(() => {
    setStep((prev) => prev - 1);
  }, []);

  useEffect(() => {
    const updateSpacing = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setSlotSpacing(244);
      } else if (width < 1024) {
        setSlotSpacing(248);
      } else {
        setSlotSpacing(250);
      }
    };

    updateSpacing();
    window.addEventListener("resize", updateSpacing, { passive: true });
    return () => window.removeEventListener("resize", updateSpacing);
  }, []);

  useEffect(() => {
    const timer = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [step, goNext]);

  return (
    <section
      aria-label="Educational institutes we worked with"
      className="relative w-full overflow-hidden bg-white py-20 text-[#111111] sm:py-28"
    >
      {/* Top-right Pill Navigation Controls */}
      <div className="mx-auto flex w-full max-w-[1260px] justify-end px-6 sm:px-10">
        <CarouselControls onPrev={goPrev} onNext={goNext} />
      </div>

      {/* Center-Spotlight Infinite Carousel Stage */}
      <div className="relative mx-auto mt-8 h-[390px] w-full max-w-[1220px] overflow-hidden sm:mt-10 sm:h-[400px]">
        {VISIBLE_OFFSETS.map((offset) => {
          const virtualIndex = step + offset;
          const itemIndex = ((virtualIndex % count) + count) % count;
          const institute = INSTITUTES[itemIndex];

          return (
            <InstituteCard
              key={virtualIndex}
              institute={institute}
              offset={offset}
              slotSpacing={slotSpacing}
              onSelect={() => {
                if (offset !== 0) {
                  setStep((prev) => prev + offset);
                }
              }}
            />
          );
        })}

        {/* Soft Left & Right White Mist Edge Fades (clips cleanly before ±3 slots) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-40 w-24 bg-gradient-to-r from-white via-white/90 to-transparent sm:w-40 lg:w-52"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-40 w-24 bg-gradient-to-l from-white via-white/90 to-transparent sm:w-40 lg:w-52"
        />
      </div>

      {/* Minimal Single-line Centered Caption */}
      <div className="mx-auto mt-4 max-w-[1260px] px-6 text-center">
        <p className="text-[14px] font-normal tracking-[0.01em] text-[#6b7280]">
          Educational institutes we worked with
        </p>
      </div>
    </section>
  );
}
