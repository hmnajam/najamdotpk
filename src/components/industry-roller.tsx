"use client";

import type { IndustryItem } from "@/components/industries-data";
import IndustryIcon from "@/components/industry-icon";

type IndustryRollerProps = {
  industries: IndustryItem[];
  step: number;
  onShift: (delta: number) => void;
};

const ROW_HEIGHT = 40;
const VISIBLE_OFFSETS = [-2, -1, 0, 1, 2];

export default function IndustryRoller({
  industries,
  step,
  onShift,
}: IndustryRollerProps) {
  const count = industries.length;
  const activeIndex = ((step % count) + count) % count;
  const activeIndustry = industries[activeIndex];

  return (
    <div className="mt-10 flex items-center gap-6 sm:gap-8">
      {/* Animated Monochrome Line-Art Icon */}
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center text-[#111111]">
        {industries.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none translate-y-3 scale-90 opacity-0"
              }`}
            >
              <IndustryIcon name={item.icon} />
            </div>
          );
        })}
      </div>

      {/* 3-Row Vertical Smooth Roller Drum */}
      <div
        role="listbox"
        aria-label="Industries list"
        aria-activedescendant={`industry-opt-${activeIndustry.id}`}
        className="relative h-[126px] flex-1 overflow-hidden"
      >
        {VISIBLE_OFFSETS.map((offset) => {
          const virtualIndex = step + offset;
          const itemIndex = ((virtualIndex % count) + count) % count;
          const item = industries[itemIndex];
          const isCenter = offset === 0;
          const isAdjacent = Math.abs(offset) === 1;
          const isHidden = Math.abs(offset) >= 2;

          return (
            <button
              key={virtualIndex}
              id={isCenter ? `industry-opt-${item.id}` : undefined}
              type="button"
              role="option"
              aria-selected={isCenter}
              tabIndex={isHidden ? -1 : 0}
              onClick={() => {
                if (offset !== 0) onShift(offset);
              }}
              style={{
                transform: `translate3d(0, calc(-50% + ${offset * ROW_HEIGHT}px), 0)`,
                opacity: isCenter ? 1 : isAdjacent ? 0.45 : 0,
              }}
              className={`absolute left-0 top-1/2 w-full border-0 bg-transparent text-left outline-none transition-[transform,opacity,color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                isHidden ? "pointer-events-none" : "cursor-pointer"
              } ${
                isCenter
                  ? "text-[20px] font-semibold tracking-[-0.015em] text-[#111111] sm:text-[22px]"
                  : "text-[18px] font-medium tracking-[-0.01em] text-[#9ca3af] hover:text-[#6b7280] sm:text-[20px]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
