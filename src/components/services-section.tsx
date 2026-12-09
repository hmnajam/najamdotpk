"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import ServiceCard from "@/components/service-card";
import { SERVICES } from "@/components/services-data";

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Unified physics refs: scrollTarget + smooth decaying dragOffset (zero conflict in every direction)
  const currentXRef = useRef(0);
  const targetXRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const maxTranslateRef = useRef(0);
  const prevWindowYRef = useRef(0);

  const isPointerDownRef = useRef(false);
  const startPointerXRef = useRef(0);
  const startTargetXRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const velocityRef = useRef(0);

  const rafIdRef = useRef(0);
  const isLoopRunningRef = useRef(false);

  const clampX = useCallback((value: number) => {
    return Math.min(maxTranslateRef.current, Math.max(0, value));
  }, []);

  const startAnimationLoop = useCallback(() => {
    if (isLoopRunningRef.current) return;
    isLoopRunningRef.current = true;

    const tick = () => {
      const diff = targetXRef.current - currentXRef.current;

      if (Math.abs(diff) < 0.15 && !isPointerDownRef.current) {
        currentXRef.current = targetXRef.current;
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(-${currentXRef.current.toFixed(2)}px, 0, 0)`;
        }
        if (beamRef.current) {
          beamRef.current.style.transform = `translate3d(${(currentXRef.current * 0.16).toFixed(2)}px, 0, 0) rotate(-6deg)`;
        }
        isLoopRunningRef.current = false;
        return;
      }

      const ease = isPointerDownRef.current ? 0.24 : 0.095;
      currentXRef.current += diff * ease;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${currentXRef.current.toFixed(2)}px, 0, 0)`;
      }
      if (beamRef.current) {
        beamRef.current.style.transform = `translate3d(${(currentXRef.current * 0.16).toFixed(2)}px, 0, 0) rotate(-6deg)`;
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
  }, []);

  const computeScrollTargetX = useCallback(() => {
    const section = sectionRef.current;
    if (!section || maxTranslateRef.current <= 0) return 0;

    const rect = section.getBoundingClientRect();
    const scrollableDistance = section.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return 0;

    const rawProgress = Math.min(
      1,
      Math.max(0, -rect.top / scrollableDistance)
    );
    const linearProgress = Math.min(
      1,
      Math.max(0, (rawProgress - 0.06) / 0.88)
    );
    const easedProgress =
      linearProgress < 0.5
        ? 2 * linearProgress * linearProgress
        : 1 - Math.pow(-2 * linearProgress + 2, 2) / 2;

    return easedProgress * maxTranslateRef.current;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    prevWindowYRef.current = window.scrollY;

    const updateBounds = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      maxTranslateRef.current = Math.max(
        0,
        track.scrollWidth - viewport.clientWidth
      );

      const scrollTarget = computeScrollTargetX();
      targetXRef.current = clampX(scrollTarget + dragOffsetRef.current);
      dragOffsetRef.current = targetXRef.current - scrollTarget;
      currentXRef.current = clampX(currentXRef.current);

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${currentXRef.current.toFixed(2)}px, 0, 0)`;
      }
    };

    const handleVerticalScroll = () => {
      const currentY = window.scrollY;
      const dy = currentY - prevWindowYRef.current;
      prevWindowYRef.current = currentY;

      if (isPointerDownRef.current || Math.abs(dy) < 0.5) return;

      const scrollTarget = computeScrollTargetX();

      // Smoothly dissolve manual dragOffset proportional to vertical scroll distance:
      // - While idle after dragging, cards stay right where you put them.
      // - As soon as you scroll up or down, cards smoothly converge back to the scroll timeline
      //   so scrolling up ALWAYS returns cleanly to card 1 and scrolling down reveals card 4!
      if (Math.abs(dragOffsetRef.current) > 0.1) {
        const decayFactor = Math.exp(-Math.abs(dy) / 140);
        dragOffsetRef.current *= decayFactor;
        if (Math.abs(dragOffsetRef.current) < 0.5) {
          dragOffsetRef.current = 0;
        }
      }

      targetXRef.current = clampX(scrollTarget + dragOffsetRef.current);
      startAnimationLoop();
    };

    updateBounds();

    const resizeObserver = new ResizeObserver(updateBounds);
    if (viewportRef.current) resizeObserver.observe(viewportRef.current);
    if (trackRef.current) resizeObserver.observe(trackRef.current);

    window.addEventListener("scroll", handleVerticalScroll, { passive: true });
    window.addEventListener("resize", updateBounds, { passive: true });

    return () => {
      cancelAnimationFrame(rafIdRef.current);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", handleVerticalScroll);
      window.removeEventListener("resize", updateBounds);
    };
  }, [clampX, computeScrollTargetX, startAnimationLoop]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (!isPointerDownRef.current) return;

      const now = performance.now();
      const dt = Math.max(1, now - lastMoveTimeRef.current);
      const dxSinceLast = event.clientX - lastPointerXRef.current;

      velocityRef.current = dxSinceLast / dt;
      lastPointerXRef.current = event.clientX;
      lastMoveTimeRef.current = now;

      const totalDeltaX = event.clientX - startPointerXRef.current;
      const desiredX = clampX(startTargetXRef.current - totalDeltaX);
      const scrollTarget = computeScrollTargetX();

      targetXRef.current = desiredX;
      dragOffsetRef.current = desiredX - scrollTarget;
      startAnimationLoop();
    };

    const handlePointerUp = () => {
      if (!isPointerDownRef.current) return;
      isPointerDownRef.current = false;
      setIsDragging(false);

      const momentumOffset = velocityRef.current * 220;
      const desiredX = clampX(targetXRef.current - momentumOffset);
      const scrollTarget = computeScrollTargetX();

      targetXRef.current = desiredX;
      dragOffsetRef.current = desiredX - scrollTarget;
      velocityRef.current = 0;
      startAnimationLoop();
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [clampX, computeScrollTargetX, startAnimationLoop]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    isPointerDownRef.current = true;
    setIsDragging(true);
    startPointerXRef.current = event.clientX;
    startTargetXRef.current = targetXRef.current;
    lastPointerXRef.current = event.clientX;
    lastMoveTimeRef.current = performance.now();
    velocityRef.current = 0;
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      event.preventDefault();
      const desiredX = clampX(targetXRef.current + event.deltaX);
      const scrollTarget = computeScrollTargetX();

      targetXRef.current = desiredX;
      dragOffsetRef.current = desiredX - scrollTarget;
      startAnimationLoop();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative h-[165vh] w-full bg-white text-[#111111]"
    >
      <div className="sticky top-0 flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white pb-24 pt-[96px] sm:pb-28">
        {/* Ambient Sweeping Lavender Light Beam Behind Cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Focused diagonal lavender-lilac light beam gliding subtly with cards */}
          <div
            ref={beamRef}
            style={{
              transform: "translate3d(0, 0, 0) rotate(-6deg)",
              background:
                "linear-gradient(90deg, rgba(216,180,254,0.16) 0%, rgba(192,132,252,0.34) 24%, rgba(168,85,247,0.30) 52%, rgba(217,156,246,0.34) 78%, rgba(233,213,255,0.14) 100%)",
            }}
            className="absolute -left-[12%] top-[34%] h-[300px] w-[124%] rounded-full blur-[68px] will-change-transform sm:h-[340px]"
          />

          {/* Soft inner amethyst highlight ribbon for luminous depth between cards */}
          <div
            style={{
              background:
                "radial-gradient(ellipse 68% 42% at 52% 58%, rgba(186, 128, 232, 0.26) 0%, rgba(216, 180, 254, 0.14) 55%, rgba(255, 255, 255, 0) 100%)",
            }}
            className="absolute inset-0"
          />

          {/* Pure white top & bottom feather masks so adjacent sections blend invisibly */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/85 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          {/* Header Row */}
          <div
            className={`flex flex-wrap items-end justify-between gap-6 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <h2
              id="services-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[42px] lg:text-[46px]"
            >
              Our services
            </h2>

            <Link
              href="#services-all"
              className="group inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.07em] text-[#111111] transition-opacity hover:opacity-75"
            >
              <span>DISCOVER OUR FULL CAPABILITIES</span>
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

          {/* Smart Hybrid Horizontal Track */}
          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onWheel={handleWheel}
            className={`mt-10 w-full touch-pan-y select-none transition-all delay-150 duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mt-12 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            } ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
          >
            <div
              ref={trackRef}
              style={{ transform: "translate3d(0, 0, 0)" }}
              className="flex w-max gap-5 will-change-transform sm:gap-6"
            >
              {SERVICES.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
