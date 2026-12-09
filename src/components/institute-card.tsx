"use client";

import type { InstituteItem } from "@/components/institutes-data";

type InstituteCardProps = {
  institute: InstituteItem;
  offset: number;
  slotSpacing: number;
  onSelect: () => void;
};

export default function InstituteCard({
  institute,
  offset,
  slotSpacing,
  onSelect,
}: InstituteCardProps) {
  const absOffset = Math.abs(offset);
  const isCenter = offset === 0;
  const isOuter = absOffset === 2;
  const isHidden = absOffset >= 3;

  // 236px * 1.125 = 265.5px -> bridges flush (0px gap) with -1 & +1 at 250px spacing
  const scale = isCenter ? 1.125 : 1;
  const translateY = isCenter ? -2 : 13;
  const translateX = offset * slotSpacing;
  const opacity = isCenter ? 1 : absOffset === 1 ? 1 : isOuter ? 0.88 : 0;
  const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : isOuter ? 10 : 0;

  return (
    <button
      type="button"
      onClick={onSelect}
      tabIndex={isHidden ? -1 : 0}
      aria-label={institute.name}
      aria-current={isCenter ? "true" : undefined}
      style={{
        transform: `translate3d(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px), 0) scale(${scale})`,
        opacity,
        zIndex,
      }}
      className={`group absolute left-1/2 top-1/2 flex h-[310px] w-[236px] flex-col items-center justify-between border-0 bg-transparent px-6 pb-8 pt-9 text-center outline-none transition-[transform,opacity] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform focus-visible:ring-1 focus-visible:ring-black/15 ${
        isHidden ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      {/* Side State Surface: cool matte #f4f5f7 fading smoothly to pure white at bottom */}
      <span
        aria-hidden="true"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 0%, black 66%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 66%, transparent 100%)",
        }}
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f4f5f7] via-[#f8f9fb] to-white transition-opacity duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCenter ? "opacity-0" : "opacity-100 group-hover:from-[#eef0f3]"
        }`}
      />

      {/* Center State Surface: pure white card with matching #f4f5f7 roof & side bridge border + soft left/right/top bridging shadow */}
      <span
        aria-hidden="true"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 0%, black 64%, transparent 96%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 64%, transparent 96%)",
        }}
        className={`pointer-events-none absolute -inset-7 p-7 transition-opacity duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCenter ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="relative block h-full w-full border-x-[4px] border-t-[4px] border-[#f4f5f7] bg-white shadow-[-12px_0_24px_-10px_rgba(15,23,42,0.08),12px_0_24px_-10px_rgba(15,23,42,0.08),0_-6px_20px_-8px_rgba(15,23,42,0.06)]">
          <span className="absolute inset-0 border-x border-t border-[#e8eaef]" />
        </span>
      </span>

      {/* Transparent Logo Area */}
      <div className="relative z-10 flex h-[142px] w-full items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={institute.logoSrc}
          alt={institute.name}
          draggable={false}
          className={`object-contain transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            institute.logoClassName ?? "max-h-24 w-auto max-w-[180px]"
          } ${isCenter ? "scale-100" : "scale-[0.94] group-hover:scale-100"}`}
        />
      </div>

      {/* Institute Name */}
      <div className="relative z-10 flex min-h-[56px] items-center justify-center">
        <p
          className={`transition-colors duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCenter
              ? "text-[14.5px] font-normal leading-[1.45] tracking-[-0.01em] text-[#111111]"
              : "text-[13.5px] font-light leading-[1.45] text-[#6b7280]"
          }`}
        >
          {institute.name}
        </p>
      </div>
    </button>
  );
}
