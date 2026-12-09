export type InstituteItem = {
  id: string;
  name: string;
  logoSrc: string;
  logoClassName?: string;
};

export const INSTITUTES: InstituteItem[] = [
  {
    id: "giaic",
    name: "GIAIC",
    logoSrc: "/institutes/giaic.webp",
    logoClassName: "h-24 w-auto sm:h-28",
  },
  {
    id: "piaic",
    name: "PIAIC",
    logoSrc: "/institutes/piaic.svg",
    logoClassName: "h-24 w-auto sm:h-28",
  },
  {
    id: "smit",
    name: "SIT",
    logoSrc: "/institutes/sit-logo.png",
    logoClassName: "max-h-16 w-auto max-w-[185px]",
  },
  {
    id: "sbil",
    name: "SBIL",
    logoSrc: "/institutes/sbilLogo.png",
    logoClassName: "h-24 w-auto sm:h-28",
  },
  {
    id: "saylani-welfare",
    name: "Saylani Welfare Trust",
    logoSrc: "/institutes/Saylani_Welfare.png",
    logoClassName: "max-h-16 w-auto max-w-[190px]",
  },
];
