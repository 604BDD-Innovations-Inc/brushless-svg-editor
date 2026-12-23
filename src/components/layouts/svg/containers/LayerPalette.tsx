"use client";

import ItemLayerPalette from "../fragments/items/ItemLayerPalette";

import { useSvgEditStore } from "@/store/SvgStore";

const LayerPalette = () => {
  const { uniqueColors } = useSvgEditStore((state) => state);

  return (
    <div className="flex flex-col gap-y-3 w-full h-fit">
      <div className="flex justify-between items-center w-full h-fit">
        <p className="text-xxs font-semibold text-foreground capitalize sm:text-xs lg:text-sm">
          color palette
        </p>
      </div>
      <div className="grid grid-cols-5 auto-rows-fr items-center gap-1.5 w-full h-fit sm:grid-cols-6">
        {uniqueColors.map((color) => (
          <ItemLayerPalette key={color} color={color} />
        ))}
      </div>
    </div>
  );
};

export default LayerPalette;
