"use client";

type CarouselControlsProps = {
  onPrev: () => void;
  onNext: () => void;
};

export default function CarouselControls({
  onPrev,
  onNext,
}: CarouselControlsProps) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-black/[0.06] bg-[#f3f4f6] px-2 py-1.5">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous institute"
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#4b5563] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:text-[#111111]"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10 3.5L5.5 8l4.5 4.5" />
        </svg>
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next institute"
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#4b5563] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:text-[#111111]"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 3.5L10.5 8 6 12.5" />
        </svg>
      </button>
    </div>
  );
}
