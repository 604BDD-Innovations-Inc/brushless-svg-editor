"use client";

import { Button } from "@/components/ui/button";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { cn } from "@/lib/utils";

import { useSvgEditStore } from "@/store/SvgStore";

interface ItemLayerPaletteProps {
  color: string;
}

const ItemLayerPalette = (props: ItemLayerPaletteProps) => {
  const {
    pathColors,
    selectedColor,
    setToolActive,
    setSelectedColor,
    setSelectedPathIds,
  } = useSvgEditStore((state) => state);

  const handleColorButtonClick = (color: string) => {
    const pathsIds = Object.keys(pathColors).filter(
      (pathId) => pathColors[pathId] === color
    );

    setSelectedColor(color);
    setSelectedPathIds(pathsIds);
    setToolActive(EnToolsSvgEditor.CURSOR);
  };

  return (
    <Button
      className={cn(
        "p-0.5 size-6 aspect-square border border-stone-200 outline outline-offset-2 rounded focus:outline-foreground focus-visible:ring-0 hover:outline-stone-300 hover:bg-transparent sm:size-7 lg:size-8",
        selectedColor === props.color
          ? "outline-foreground"
          : "outline-transparent"
      )}
      style={{ backgroundColor: props.color }}
      onClick={() => handleColorButtonClick(props.color)}
    />
  );
};

export default ItemLayerPalette;
