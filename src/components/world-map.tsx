import { GLOBAL_MAP_SRC } from "@/components/global-data";

type WorldMapProps = {
  isVisible: boolean;
};

export default function WorldMap({ isVisible }: WorldMapProps) {
  return (
    <div className="relative mx-auto w-full max-w-[780px] select-none">
      <div className="relative aspect-[3/2] w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={GLOBAL_MAP_SRC}
          alt="Global presence world map"
          draggable={false}
          className={`h-full w-full object-contain transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
          }`}
        />
      </div>
    </div>
  );
}
