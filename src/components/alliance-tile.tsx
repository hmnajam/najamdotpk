import type { AllianceItem } from "@/components/alliances-data";

type AllianceTileProps = {
  alliance: AllianceItem;
  isVisible: boolean;
  delayMs: number;
};

export default function AllianceTile({
  alliance,
  isVisible,
  delayMs,
}: AllianceTileProps) {
  return (
    <div
      style={{ transitionDelay: isVisible ? `${delayMs}ms` : "0ms" }}
      className={`group flex h-[126px] items-center justify-center rounded-[10px] bg-white px-5 shadow-[0_2px_10px_rgba(15,23,42,0.025)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(15,23,42,0.07)] sm:h-[138px] lg:h-[146px] ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={alliance.logoSrc}
        alt={alliance.name}
        draggable={false}
        className={`max-w-[130px] object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] sm:max-w-[148px] ${alliance.logoClassName}`}
      />
    </div>
  );
}
