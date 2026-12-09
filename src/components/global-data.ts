export type GlobalStat = {
  id: string;
  title: string;
  subtitle: string;
};

export const GLOBAL_MAP_SRC = "/global/map.png";

export const GLOBAL_STATS: GlobalStat[] = [
  {
    id: "continents",
    title: "4+ Continents",
    subtitle: "North America, Europe, Middle East & Asia",
  },
  {
    id: "delivery",
    title: "24/7 Delivery",
    subtitle: "Timezone-aligned product & AI engineering teams",
  },
  {
    id: "scale",
    title: "Global Reach",
    subtitle: "Built for startups, scale-ups, and modern enterprises",
  },
];
