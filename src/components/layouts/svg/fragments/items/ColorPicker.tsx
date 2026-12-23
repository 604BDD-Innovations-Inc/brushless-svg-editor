"use client";

import { useCallback } from "react";

import { HexColorPicker } from "react-colorful";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { cn } from "@/lib/utils";
import { getColorFrequency } from "@/utils/svg/reduce";
import { saveCurrentState } from "@/utils/svg/undoRedo";

import { useSvgEditStore } from "@/store/SvgStore";

interface ColorPickerProps {
  type: "tool" | "layering";
}

const ColorPicker = (props: ColorPickerProps) => {
  const stateSvgEdit = useSvgEditStore((state) => state);

  const classNameHexColor =
    props.type === "tool"
      ? "!w-32 !h-28 mxs:!h-32 sm:!size-40 lg:!size-48 lg:landscape:!size-40"
      : "!size-40 !rounded sm:!w-60 sm:!h-52";
  const classNameInputColor =
    props.type === "tool"
      ? "w-32 mxs:w-32 sm:w-40 lg:w-48 lg:landscape:w-40"
      : "w-full";

  const handleSaveCurrentState = useCallback(() => {
    saveCurrentState(stateSvgEdit);
  }, [stateSvgEdit]);

  const handleColorChange = (colorParams: string) => {
    if (stateSvgEdit.selectedPathIds.length > 0) {
      const color = colorParams.toUpperCase();

      const newPathColors = { ...stateSvgEdit.pathColors };
      const newCurrentColorPalette = { ...stateSvgEdit.currentColorPalette };

      stateSvgEdit.selectedPathIds.forEach((pathId) => {
        if (newPathColors[pathId] !== color) {
          newPathColors[pathId] = color;
        }
        if (newCurrentColorPalette[pathId] !== color) {
          newCurrentColorPalette[pathId] = color;
        }
      });

      const topUniqueColors = getColorFrequency(Object.values(newPathColors));

      stateSvgEdit.setUniqueColors(Object.keys(topUniqueColors));

      stateSvgEdit.setPathColors(newPathColors);
      stateSvgEdit.setCurrentColorPalette(newCurrentColorPalette);

      stateSvgEdit.setSelectedColor(color);
    }
  };

  const handleColorChangeBucket = useCallback(
    (colorParams: string) => {
      const color = colorParams.toUpperCase();

      stateSvgEdit.setSelectedColor(color);
    },
    [stateSvgEdit]
  );

  return (
    <div
      className={cn(
        "flex flex-col gap-y-2 w-fit h-fit bg-white rounded sm:gap-y-3",
        Boolean(props.type === "tool") && "p-2"
      )}
    >
      <HexColorPicker
        color={stateSvgEdit.selectedColor}
        className={classNameHexColor}
        onChange={
          props.type === "tool" ? handleColorChangeBucket : handleColorChange
        }
        onMouseDown={() => {
          if (
            props.type !== "tool" &&
            stateSvgEdit.selectedPathIds.length > 0
          ) {
            handleSaveCurrentState();
            stateSvgEdit.setToolActive(EnToolsSvgEditor.CURSOR);
          }
        }}
        onTouchStart={() => {
          if (
            props.type !== "tool" &&
            stateSvgEdit.selectedPathIds.length > 0
          ) {
            handleSaveCurrentState();
            stateSvgEdit.setToolActive(EnToolsSvgEditor.CURSOR);
          }
        }}
      />
      <input
        id="input-color_picker-svg-editor"
        type="text"
        value={stateSvgEdit.selectedColor}
        className={cn(
          "py-1.5 px-2.5 w-full h-fit bg-gray-200 !text-xxs text-foreground text-center uppercase rounded focus:outline-none sm:!text-xs lg:py-1.5 lg:!text-sm",
          classNameInputColor
        )}
        onChange={(e) =>
          props.type === "tool"
            ? handleColorChangeBucket(e.target.value)
            : handleColorChange(e.target.value)
        }
        onInput={(e: any) => {
          stateSvgEdit.setSelectedColor(e.target.value);

          if (props.type !== "tool") {
            handleSaveCurrentState();
          }
        }}
        onMouseDown={() => {
          if (props.type !== "tool") {
            stateSvgEdit.setToolActive(EnToolsSvgEditor.CURSOR);
          }
        }}
        onTouchStart={() => {
          if (props.type !== "tool") {
            stateSvgEdit.setToolActive(EnToolsSvgEditor.CURSOR);
          }
        }}
      />
    </div>
  );
};

export default ColorPicker;
