"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ScrollProgress from "@/components/scroll-progress";

type NavItem = {
  label: string;
  items: { label: string; href: string }[];
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "Services",
    items: [
      { label: "Digital Consulting & Strategy", href: "#services-consulting" },
      { label: "Cloud & Infrastructure", href: "#services-cloud" },
      { label: "Data & AI", href: "#services-ai" },
      { label: "Application Engineering", href: "#services-engineering" },
    ],
  },
  {
    label: "Industries",
    items: [
      { label: "Banking & Financial Services", href: "#industries-banking" },
      { label: "Telecommunications", href: "#industries-telecom" },
      { label: "Retail & CPG", href: "#industries-retail" },
      { label: "Healthcare", href: "#industries-healthcare" },
    ],
  },
  {
    label: "Insights",
    items: [
      { label: "Case Studies", href: "#insights-cases" },
      { label: "Blogs & Articles", href: "#insights-blogs" },
      { label: "Whitepapers", href: "#insights-whitepapers" },
      { label: "Newsroom", href: "#insights-news" },
    ],
  },
  {
    label: "About",
    items: [
      { label: "Who We Are", href: "#about-who" },
      { label: "Leadership", href: "#about-leadership" },
      { label: "Partnerships", href: "#about-partnerships" },
      { label: "Contact Us", href: "#about-contact" },
    ],
  },
];

const REGIONS = [
  { code: "PK", label: "Pakistan" },
  { code: "AE", label: "United Arab Emirates" },
  { code: "SA", label: "Saudi Arabia" },
  { code: "UK", label: "United Kingdom" },
  { code: "US", label: "United States" },
];

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [regionOpen, setRegionOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("PK");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(false);

  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      setIsLightTheme(y >= window.innerHeight - 70);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setRegionOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setRegionOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const light = isLightTheme && !mobileOpen;

  return (
    <header
      ref={navRef}
      className={`fixed left-0 right-0 top-0 z-50 w-full border-b transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        light
          ? "border-black/10 bg-white/95 text-[#111111] backdrop-blur-md"
          : isScrolled || mobileOpen
            ? "border-white/15 bg-[#0a080f]/95 text-white backdrop-blur-md"
            : "border-white/15 bg-black/15 text-white backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto flex h-[66px] w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
        {/* Left: Brand + Main Navigation */}
        <div className="flex h-full items-center gap-10 lg:gap-14">
          <Link
            href="/"
            className={`select-none text-[25px] font-medium leading-none tracking-[-0.03em] transition-colors hover:opacity-85 ${
              light ? "text-[#5f6368]" : "text-white"
            }`}
          >
            najam.pk
          </Link>

          <nav className="hidden h-full items-center gap-7 md:flex lg:gap-9">
            {NAV_ITEMS.map((nav) => {
              const isOpen = openMenu === nav.label;
              return (
                <div
                  key={nav.label}
                  className="relative flex h-full items-center"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setRegionOpen(false);
                      setOpenMenu(isOpen ? null : nav.label);
                    }}
                    aria-expanded={isOpen}
                    className={`flex cursor-pointer items-center gap-1.5 text-[14px] font-normal tracking-[0.01em] transition-colors ${
                      light
                        ? "text-[#111111] hover:text-[#7b2fb3]"
                        : "text-white/95 hover:text-white"
                    }`}
                  >
                    <span>{nav.label}</span>
                    <svg
                      width="7"
                      height="5"
                      viewBox="0 0 7 5"
                      fill="none"
                      aria-hidden="true"
                      className={`mt-0.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path d="M3.5 5L0 0.5H7L3.5 5Z" fill="currentColor" />
                    </svg>
                  </button>

                  {isOpen && (
                    <div
                      className={`absolute left-0 top-full mt-px w-64 border py-2 shadow-2xl ${
                        light
                          ? "border-black/10 bg-white"
                          : "border-white/15 bg-[#0f0c16]"
                      }`}
                    >
                      {nav.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className={`block px-4 py-2.5 text-[13.5px] transition-colors ${
                            light
                              ? "text-[#374151] hover:bg-black/5 hover:text-[#111111]"
                              : "text-white/80 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Right: Region / Globe Selector */}
        <div className="flex h-full items-center">
          <div
            className={`relative hidden h-full items-center border-l pl-6 pr-2 md:flex ${
              light ? "border-black/10" : "border-white/15"
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                setRegionOpen((prev) => !prev);
              }}
              aria-label="Select region"
              aria-expanded={regionOpen}
              className={`flex cursor-pointer items-center gap-1.5 transition-opacity hover:opacity-75 ${
                light ? "text-[#111111]" : "text-white/95"
              }`}
            >
              {/* Globe icon */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9.5" />
                <path d="M2.5 12h19" />
                <path d="M12 2.5a14.5 14.5 0 0 1 0 19" />
                <path d="M12 2.5a14.5 14.5 0 0 0 0 19" />
              </svg>

              {/* Slim downward arrow matching reference */}
              <svg
                width="11"
                height="13"
                viewBox="0 0 12 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`transition-transform duration-150 ${
                  regionOpen ? "rotate-180" : ""
                }`}
              >
                <path d="M6 2v9.5" />
                <path d="M2.5 8.5L6 12l3.5-3.5" />
              </svg>
            </button>

            {regionOpen && (
              <div
                className={`absolute right-0 top-full mt-px w-52 border py-2 shadow-2xl ${
                  light
                    ? "border-black/10 bg-white"
                    : "border-white/15 bg-[#0f0c16]"
                }`}
              >
                {REGIONS.map((region) => (
                  <button
                    key={region.code}
                    type="button"
                    onClick={() => {
                      setSelectedRegion(region.code);
                      setRegionOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left text-[13.5px] transition-colors ${
                      light
                        ? selectedRegion === region.code
                          ? "font-medium text-[#111111] hover:bg-black/5"
                          : "text-[#4b5563] hover:bg-black/5"
                        : selectedRegion === region.code
                          ? "font-medium text-white hover:bg-white/5"
                          : "text-white/75 hover:bg-white/5"
                    }`}
                  >
                    <span>{region.label}</span>
                    <span
                      className={`text-[11px] ${
                        light ? "text-black/45" : "text-white/45"
                      }`}
                    >
                      {region.code}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className={`flex cursor-pointer items-center justify-center p-2 md:hidden ${
              light ? "text-[#111111]" : "text-white"
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M3 7h18M3 12h18M3 17h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Orange scroll progress loader bar right below navbar */}
      <ScrollProgress />

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-[#0c0912] px-6 py-4 text-white md:hidden">
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((nav) => {
              const expanded = mobileExpanded === nav.label;
              return (
                <div key={nav.label} className="py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(expanded ? null : nav.label)
                    }
                    className="flex w-full cursor-pointer items-center justify-between text-[15px] text-white/95"
                  >
                    <span>{nav.label}</span>
                    <svg
                      width="8"
                      height="6"
                      viewBox="0 0 7 5"
                      fill="none"
                      aria-hidden="true"
                      className={`transition-transform duration-150 ${
                        expanded ? "rotate-180" : ""
                      }`}
                    >
                      <path d="M3.5 5L0 0.5H7L3.5 5Z" fill="currentColor" />
                    </svg>
                  </button>
                  {expanded && (
                    <div className="mt-2 flex flex-col gap-1 pl-3">
                      {nav.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="py-1.5 text-[14px] text-white/70 hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3">
              <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-white/50">
                <span>Region</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((region) => (
                  <button
                    key={region.code}
                    type="button"
                    onClick={() => {
                      setSelectedRegion(region.code);
                      setMobileOpen(false);
                    }}
                    className={`cursor-pointer border px-2.5 py-1 text-xs transition-colors ${
                      selectedRegion === region.code
                        ? "border-white text-white"
                        : "border-white/20 text-white/70 hover:border-white/40"
                    }`}
                  >
                    {region.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
