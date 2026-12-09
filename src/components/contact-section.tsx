"use client";

import { useEffect, useRef, useState } from "react";
import ContactBackdrop from "@/components/contact-backdrop";
import ContactForm from "@/components/contact-form";

export default function ContactSection() {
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
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about-contact"
      aria-labelledby="contact-heading"
      className="relative w-full bg-[#040307] py-20 text-white sm:py-24 lg:py-28"
    >
      <ContactBackdrop />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left Column: Sticky Headline */}
        <div
          className={`transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] lg:sticky lg:top-44 lg:col-span-5 lg:pt-28 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <h2
            id="contact-heading"
            className="text-[40px] font-light leading-[1.16] tracking-[-0.025em] text-white sm:text-[48px] lg:text-[54px]"
          >
            <span className="block">
              <span className="text-[#b668dc]">Let&apos;s build</span>{" "}
              <span>what&apos;s</span>
            </span>
            <span className="block">next, together.</span>
          </h2>
        </div>

        {/* Right Column: Elevated White Form Card */}
        <div
          className={`transition-all delay-150 duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] lg:col-span-7 lg:flex lg:justify-end ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="w-full max-w-[540px]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
