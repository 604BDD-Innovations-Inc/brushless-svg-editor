"use client";

import ItemLayerPath from "../fragments/items/ItemLayerPath";

import { useSvgEditStore } from "@/store/SvgStore";

const LayerPath = () => {
  const { pathList } = useSvgEditStore((state) => state);

  return (
    <div className="relative flex flex-col gap-y-3 size-full">
      <div className="flex justify-between items-center w-full h-fit">
        <p className="text-xxs font-semibold text-foreground capitalize sm:text-xs lg:text-sm">
          Layers
        </p>
      </div>
      <div className="flex-shrink overflow-scroll flex flex-col items-center gap-1.5 w-full h-fit max-h-full">
        {pathList.map((path, index) => (
          <ItemLayerPath key={index} pathId={path} />
        ))}
      </div>
    </div>
  );
};

export default LayerPath;
