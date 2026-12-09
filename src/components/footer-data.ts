export type FooterLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  id: "linkedin" | "facebook" | "instagram" | "youtube" | "x";
  label: string;
  href: string;
};

export const FOOTER_PRIMARY_LINKS: FooterLink[] = [
  { label: "Industries", href: "#industries" },
  { label: "Insights", href: "#insights-cases" },
  { label: "Services", href: "#services" },
  { label: "Partnerships", href: "#about-partnerships" },
  { label: "Global Reach", href: "#global-presence" },
  { label: "About us", href: "#about-contact" },
];

export const FOOTER_LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href: "#privacy-policy" },
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Sitemap", href: "#sitemap" },
  { label: "Cookie Policy", href: "#cookies" },
];

export const FOOTER_SOCIALS: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
  { id: "facebook", label: "Facebook", href: "https://facebook.com" },
  { id: "instagram", label: "Instagram", href: "https://instagram.com" },
  { id: "youtube", label: "YouTube", href: "https://youtube.com" },
  { id: "x", label: "X", href: "https://x.com" },
];
