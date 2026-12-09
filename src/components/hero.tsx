"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type HeroSlide = {
  id: string;
  titleLines: string[];
  description: string;
  ctaLabel: string;
  ctaHref: string;
  mediaType: "video" | "image";
  mediaSrc: string;
  posterSrc?: string;
  fallbackBg: string;
  overlayBg: string;
};

const AUTOPLAY_INTERVAL_MS = 10000;

const SLIDES: HeroSlide[] = [
  {
    id: "ai-native",
    titleLines: ["Leading change", "through AI-native", "technology"],
    description:
      "Strategy, consulting, and technology services built for the next era of enterprise growth.",
    ctaLabel: "LEAD WITH AI",
    ctaHref: "#services-ai",
    mediaType: "video",
    mediaSrc: "/hero/hero.mp4",
    posterSrc: "/hero/hero-poster.jpg",
    fallbackBg:
      "radial-gradient(circle at 82% 52%, rgba(56, 189, 248, 0.34) 0%, rgba(168, 85, 247, 0.32) 26%, rgba(30, 12, 56, 0.45) 48%, #040308 74%)",
    overlayBg:
      "linear-gradient(90deg, rgba(4, 3, 8, 0.72) 0%, rgba(4, 3, 8, 0.36) 44%, rgba(4, 3, 8, 0.05) 72%, rgba(4, 3, 8, 0) 100%)",
  },
  {
    id: "it-consulting",
    titleLines: ["IT Consulting And", "AI Transformation", "Built For Tomorrow"],
    description:
      "Helping enterprises modernize, scale, and lead through world-class technology delivery.",
    ctaLabel: "BUILD THE FUTURE NOW",
    ctaHref: "#services-consulting",
    mediaType: "image",
    mediaSrc: "/hero/1st.jpeg",
    fallbackBg:
      "radial-gradient(circle at 85% 45%, rgba(217, 70, 239, 0.42) 0%, rgba(126, 34, 206, 0.48) 32%, rgba(36, 7, 74, 0.92) 64%, #15032b 100%)",
    overlayBg:
      "linear-gradient(90deg, rgba(20, 4, 42, 0.55) 0%, rgba(20, 4, 42, 0.22) 45%, rgba(20, 4, 42, 0) 75%)",
  },
  {
    id: "modern-banking",
    titleLines: ["Engineering", "Momentum For", "Modern Banking"],
    description:
      "najam.pk helps leading financial institutions modernize their developer ecosystem, enabling teams to move faster, work smarter, and deliver better digital banking experiences.",
    ctaLabel: "READ MORE",
    ctaHref: "#industries-banking",
    mediaType: "image",
    mediaSrc: "/hero/2nd.jpeg",
    fallbackBg:
      "radial-gradient(circle at 88% 18%, rgba(147, 51, 234, 0.34) 0%, rgba(79, 70, 229, 0.22) 34%, rgba(12, 9, 18, 0.96) 66%, #07050b 100%)",
    overlayBg:
      "linear-gradient(90deg, rgba(5, 4, 9, 0.58) 0%, rgba(5, 4, 9, 0.22) 45%, rgba(5, 4, 9, 0) 75%)",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(goNext, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [activeIndex, goNext]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 2) {
      setVideoReady(true);
    }

    if (SLIDES[activeIndex].mediaType === "video") {
      video.play().catch(() => {
        // Ignore browser autoplay restrictions
      });
    } else {
      video.pause();
    }
  }, [activeIndex]);

  const markMediaFailed = (id: string) => {
    setFailedMedia((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <section
      aria-label="Hero showcase"
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#06040a] text-white"
    >
      {/* Background Slides (Video + Images) */}
      {SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        const hasMediaError = Boolean(failedMedia[slide.id]);

        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive
                ? "z-10 opacity-100"
                : "z-0 pointer-events-none opacity-0"
            }`}
          >
            {/* Fallback ambient background */}
            <div
              className="absolute inset-0"
              style={{ background: slide.fallbackBg }}
            />

            {/* Instant First-Frame Poster underneath video for zero-latency LCP */}
            {slide.mediaType === "video" && slide.posterSrc && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={slide.posterSrc}
                alt=""
                fetchPriority="high"
                decoding="sync"
                className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "scale-100" : "scale-[1.05]"
                }`}
              />
            )}

            {/* Slide Media with subtle cinematic scale settle */}
            {slide.mediaType === "video" && !hasMediaError && (
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={slide.posterSrc}
                onLoadedData={() => setVideoReady(true)}
                onCanPlay={() => setVideoReady(true)}
                onError={() => markMediaFailed(slide.id)}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-[transform,opacity] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                  isActive ? "scale-100" : "scale-[1.05]"
                } ${videoReady ? "opacity-100" : "opacity-0"}`}
              >
                <source src={slide.mediaSrc} type="video/mp4" />
              </video>
            )}

            {slide.mediaType === "image" && !hasMediaError && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={slide.mediaSrc}
                alt={slide.titleLines.join(" ")}
                loading="eager"
                onError={() => markMediaFailed(slide.id)}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                  isActive ? "scale-100" : "scale-[1.05]"
                }`}
              />
            )}

            {/* Subtle left-side readability gradient */}
            <div
              className="absolute inset-0"
              style={{ background: slide.overlayBg }}
            />

            {/* Foreground Text Content with staggered luxury motion */}
            <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-center px-14 pt-[66px] sm:px-16 lg:px-16">
              <div className="max-w-[680px]">
                <h1 className="text-[38px] font-light leading-[1.08] tracking-[-0.025em] text-white sm:text-[54px] lg:text-[66px]">
                  {slide.titleLines.map((line, lineIdx) => (
                    <span
                      key={line}
                      style={{
                        transitionDelay: isActive
                          ? `${80 + lineIdx * 90}ms`
                          : "0ms",
                      }}
                      className={`block transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "translate-y-6 opacity-0"
                      }`}
                    >
                      {line}
                    </span>
                  ))}
                </h1>

                <p
                  style={{ transitionDelay: isActive ? "320ms" : "0ms" }}
                  className={`mt-6 max-w-[540px] text-[16px] font-light leading-[1.55] text-white/85 transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:text-[18px] lg:text-[19px] ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }`}
                >
                  {slide.description}
                </p>

                <div
                  style={{ transitionDelay: isActive ? "430ms" : "0ms" }}
                  className={`mt-9 transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }`}
                >
                  <Link
                    href={slide.ctaHref}
                    className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.07em] text-[#09070c] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:bg-white/95 sm:text-[13px]"
                  >
                    <span>{slide.ctaLabel}</span>
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                    >
                      <path d="M3 8h10" />
                      <path d="M9 4l4 4-4 4" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Left Chevron Navigation */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-1 top-1/2 z-20 -translate-y-1/2 cursor-pointer px-1 py-2 text-white/70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-x-1 hover:text-white sm:left-2"
      >
        <svg
          width="28"
          height="42"
          viewBox="0 0 24 38"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 3L4 19l14 16" />
        </svg>
      </button>

      {/* Right Chevron Navigation */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-1 top-1/2 z-20 -translate-y-1/2 cursor-pointer px-1 py-2 text-white/70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 hover:text-white sm:right-2"
      >
        <svg
          width="28"
          height="42"
          viewBox="0 0 24 38"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 3l14 16L6 35" />
        </svg>
      </button>
    </section>
  );
}
