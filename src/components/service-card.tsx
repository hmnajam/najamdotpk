"use client";

import Link from "next/link";
import { useState } from "react";
import type { ServiceItem } from "@/components/services-data";

type ServiceCardProps = {
  service: ServiceItem;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group relative flex h-[460px] w-[305px] shrink-0 select-none flex-col justify-between overflow-hidden rounded-[12px] bg-white shadow-[0_8px_30px_rgba(88,28,135,0.05)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(126,34,206,0.14)] sm:h-[485px] sm:w-[345px] lg:w-[365px]">
      {/* Bottom 3D Wave Artwork Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[270px] overflow-hidden"
      >
        {imageFailed ? (
          <div
            style={{ background: service.fallbackGradient }}
            className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={service.imageSrc}
            alt=""
            draggable={false}
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-bottom transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.08] group-hover:blur-[4px]"
          />
        )}

        {/* Top soft white seam fade so artwork blends cleanly into white card */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white via-white/70 to-transparent transition-opacity duration-500 group-hover:opacity-0" />
      </div>

      {/* Hover Frosted Lilac-Purple Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#b68ec7] via-[#b289c4]/95 to-[#a87dbe]/78 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
      />

      {/* Card Text Content */}
      <div className="relative z-10 flex flex-col px-7 pt-8 sm:px-8 sm:pt-9">
        <h3 className="text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#111111] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white sm:text-[29px]">
          {service.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h3>

        <p className="mt-4 text-[14.5px] font-normal leading-[1.6] text-[#4b5563] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white/90 sm:text-[15px]">
          {service.description}
        </p>

        <div className="mt-6">
          <Link
            href={service.href}
            draggable={false}
            onPointerDown={(e) => e.stopPropagation()}
            className="group/link inline-flex cursor-pointer items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#111111] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white"
          >
            <span className="group-hover/link:underline group-hover/link:underline-offset-4">
              LEARN MORE
            </span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1.5"
            >
              <path d="M3 8h10" />
              <path d="M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
