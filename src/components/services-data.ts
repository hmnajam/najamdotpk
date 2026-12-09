export type ServiceItem = {
  id: string;
  titleLines: string[];
  description: string;
  href: string;
  imageSrc: string;
  fallbackGradient: string;
};

export const SERVICES: ServiceItem[] = [
  {
    id: "ai-transformation",
    titleLines: ["AI", "Transformation"],
    description:
      "Drive measurable business value with scalable AI capabilities across GenAI, Predictive AI, ML, and automation to enhance decisions, productivity, and operational agility.",
    href: "#services-ai",
    imageSrc: "/services/ai-transformation.jpeg",
    fallbackGradient:
      "radial-gradient(ellipse at 65% 85%, rgba(168, 85, 247, 0.42) 0%, rgba(129, 140, 248, 0.34) 38%, rgba(233, 213, 255, 0.18) 65%, rgba(255, 255, 255, 0) 85%)",
  },
  {
    id: "data-analytics",
    titleLines: ["Data and", "Analytics"],
    description:
      "Organise, analyse, and activate your data to uncover insights faster, make better decisions, and stay competitive in constantly changing markets.",
    href: "#services-data",
    imageSrc: "/services/data-analytics.jpeg",
    fallbackGradient:
      "radial-gradient(ellipse at 50% 90%, rgba(217, 70, 239, 0.36) 0%, rgba(139, 92, 246, 0.32) 42%, rgba(196, 181, 253, 0.2) 68%, rgba(255, 255, 255, 0) 88%)",
  },
  {
    id: "cloud",
    titleLines: ["Cloud"],
    description:
      "From cloud migration to optimisation, we create secure, scalable environments that improve agility, reduce complexity, and support continuous innovation across your enterprise.",
    href: "#services-cloud",
    imageSrc: "/services/cloud.jpeg",
    fallbackGradient:
      "radial-gradient(ellipse at 50% 92%, rgba(147, 197, 253, 0.45) 0%, rgba(167, 139, 250, 0.38) 40%, rgba(240, 171, 252, 0.22) 66%, rgba(255, 255, 255, 0) 86%)",
  },
  {
    id: "digital",
    titleLines: ["Digital"],
    description:
      "We bring strategy, design, and technology into one connected approach; helping you modernise systems, improve customer journeys, and deliver meaningful business outcomes.",
    href: "#services-digital",
    imageSrc: "/services/digital.jpeg",
    fallbackGradient:
      "radial-gradient(ellipse at 70% 88%, rgba(192, 132, 252, 0.44) 0%, rgba(129, 140, 248, 0.34) 40%, rgba(244, 114, 182, 0.2) 66%, rgba(255, 255, 255, 0) 86%)",
  },
];
