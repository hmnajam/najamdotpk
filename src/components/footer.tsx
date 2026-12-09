import Link from "next/link";
import {
  FOOTER_LEGAL_LINKS,
  FOOTER_PRIMARY_LINKS,
  FOOTER_SOCIALS,
  type SocialLink,
} from "@/components/footer-data";
import FooterNewsletter from "@/components/footer-newsletter";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "linkedin":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42A1.96 1.96 0 1 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22C14.37 8.22 13.48 9.24 13.02 9.98V8.5H9.65C9.7 9.46 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.03 13.05 12.7 13.15 12.46C13.42 11.8 14.03 11.12 15.06 11.12C16.4 11.12 17.07 12.14 17.07 13.63V19.5H20.44V13.02Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21V12.8H16.3L16.7 9.6H13.5V7.55C13.5 6.62 13.76 5.99 15.09 5.99H16.8V3.12C16.5 3.08 15.49 3 14.31 3C11.85 3 10.17 4.5 10.17 7.25V9.6H7.4V12.8H10.17V21H13.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19A2.75 2.75 0 0 0 19.64 5.24C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19C1.96 8.91 1.96 12 1.96 12s0 3.09.46 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95c.46-1.72.46-4.81.46-4.81s0-3.09-.46-4.81ZM10 15.15V8.85L15.4 12L10 15.15Z" />
        </svg>
      );
    case "x":
      return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#0b0a0f] text-white">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 sm:px-10 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-16">
        {/* Column 1: Brand, Copyright & Socials */}
        <div className="lg:col-span-3">
          <Link
            href="/"
            className="inline-block select-none text-[28px] font-medium leading-none tracking-[-0.03em] text-white transition-opacity hover:opacity-85"
          >
            najam.pk
          </Link>

          <p className="mt-3 text-[11.5px] text-white/55">
            &copy; 2026 najam.pk. All Rights Reserved.
          </p>

          <div className="mt-5 flex items-center gap-2.5">
            {FOOTER_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0b0a0f] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#c4b5fd]"
              >
                <SocialIcon id={social.id} />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Primary Navigation Links */}
        <div className="lg:col-span-2 lg:col-start-5">
          <ul className="space-y-3.5">
            {FOOTER_PRIMARY_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-[13.5px] font-normal text-white/85 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Legal Links */}
        <div className="lg:col-span-2">
          <ul className="space-y-3.5">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-[13.5px] font-normal text-white/85 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="sm:col-span-2 lg:col-span-4 lg:flex lg:justify-end">
          <FooterNewsletter />
        </div>
      </div>
    </footer>
  );
}
