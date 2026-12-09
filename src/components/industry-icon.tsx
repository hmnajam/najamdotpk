import type { IndustryIconName } from "@/components/industries-data";

type IndustryIconProps = {
  name: IndustryIconName;
};

export default function IndustryIcon({ name }: IndustryIconProps) {
  switch (name) {
    case "healthcare":
      return (
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="8" y="13" width="32" height="25" rx="4" />
          <path d="M18 13V9.5A2.5 2.5 0 0 1 20.5 7h7A2.5 2.5 0 0 1 30 9.5V13" />
          <path d="M24 19.5v12" />
          <path d="M18 25.5h12" />
        </svg>
      );

    case "saas":
      return (
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="7" y="9" width="34" height="24" rx="3" />
          <path d="M7 16h34" />
          <path d="M19 22l-3.5 3 3.5 3" />
          <path d="M29 22l3.5 3-3.5 3" />
          <path d="M25.5 21l-3 8" />
          <path d="M18 39h12" />
          <path d="M24 33v6" />
        </svg>
      );

    case "public-sector":
      return (
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M24 7v4" />
          <path d="M16 19a8 8 0 0 1 16 0" />
          <path d="M11 19h26" />
          <path d="M14 19v16" />
          <path d="M21 19v16" />
          <path d="M27 19v16" />
          <path d="M34 19v16" />
          <path d="M8 35h32" />
          <path d="M6 39h36" />
        </svg>
      );

    case "legal":
      return (
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M24 8v30" />
          <path d="M14 38h20" />
          <path d="M10 14h28" />
          <path d="M13 14l-4.5 11h9L13 14z" />
          <path d="M8.5 25a4.5 4.5 0 0 0 9 0" />
          <path d="M35 14l-4.5 11h9L35 14z" />
          <path d="M30.5 25a4.5 4.5 0 0 0 9 0" />
        </svg>
      );

    case "ecommerce":
      return (
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11 16h26l2 22H9l2-22z" />
          <path d="M17.5 16v-2.5a6.5 6.5 0 0 1 13 0V16" />
          <path d="M19 23a5 5 0 0 0 10 0" />
        </svg>
      );

    case "fintech":
      return (
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 18L24 8l17 10H7z" />
          <path d="M10 18v3h28v-3" />
          <path d="M13 21v14" />
          <path d="M19.5 21v14" />
          <path d="M28.5 21v14" />
          <path d="M35 21v14" />
          <path d="M9 35h30" />
          <path d="M6 39h36" />
          <text
            x="24"
            y="16"
            textAnchor="middle"
            fontSize="7"
            fill="currentColor"
            stroke="none"
            fontWeight="600"
          >
            $
          </text>
        </svg>
      );
  }
}
