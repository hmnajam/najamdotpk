export type IndustryIconName =
  | "healthcare"
  | "saas"
  | "public-sector"
  | "legal"
  | "ecommerce"
  | "fintech";

export type IndustryItem = {
  id: string;
  label: string;
  href: string;
  icon: IndustryIconName;
};

export const INDUSTRIES_IMAGE_SRC = "/industries/we-serve.jpg";

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "healthcare-diagnostics",
    label: "Healthcare & Diagnostics",
    href: "#industries-healthcare",
    icon: "healthcare",
  },
  {
    id: "b2b-saas-startups",
    label: "B2B SaaS & Tech Startups",
    href: "#industries-saas",
    icon: "saas",
  },
  {
    id: "public-sector-govtech",
    label: "Public Sector & GovTech",
    href: "#industries-govtech",
    icon: "public-sector",
  },
  {
    id: "legal-compliance",
    label: "Legal & Compliance",
    href: "#industries-legal",
    icon: "legal",
  },
  {
    id: "ecommerce-retail",
    label: "E-Commerce & Retail",
    href: "#industries-ecommerce",
    icon: "ecommerce",
  },
  {
    id: "fintech-financial-services",
    label: "FinTech & Financial Services",
    href: "#industries-fintech",
    icon: "fintech",
  },
];
