"use client";

import { useCallback, useEffect, useState } from "react";

import ColorPicker from "@/components/layouts/svg/fragments/items/ColorPicker";
import ButtonTool from "../fragments/buttons/ButtonTool";
import TooltipItemTool from "../fragments/tooltip/TooltipItemTool";
import ToolTutorialHoverCard from "../fragments/tooltip/ToolTutorialHoverCard";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { getColorFrequency } from "@/utils/svg/reduce";
import { saveCurrentState } from "@/utils/svg/undoRedo";
import { handleMouseEnter, handleMouseLeave } from "@/utils/svg/utils";

import { useSvgEditStore } from "@/store/SvgStore";
import { EnToolsSvgEditor } from "@/types/svgEditor";
import { useTutorialStore } from "@/store/tutorialStore";

const FillBucketTool = () => {
  const stateSvgEdit = useSvgEditStore((state) => state);
  const { tutorial } = useTutorialStore((state) => state);

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [mousedownOutPath, setMousedownOutPath] = useState<boolean>(false);

  const handleSaveCurrentState = useCallback(
    () => saveCurrentState(stateSvgEdit),
    [stateSvgEdit]
  );

  const handlePathClick = useCallback(
    (event: any) => {
      const pathId = event.target.getAttribute("id");

      const newPathColors = { ...stateSvgEdit.pathColors };
      const newCurrentColorPalette = { ...stateSvgEdit.currentColorPalette };

      newPathColors[pathId] = stateSvgEdit.selectedColor;
      newCurrentColorPalette[pathId] = stateSvgEdit.selectedColor;

      const topUniqueColors = getColorFrequency(Object.values(newPathColors));
      stateSvgEdit.setUniqueColors(Object.keys(topUniqueColors));

      stateSvgEdit.setPathColors(newPathColors);
      stateSvgEdit.setCurrentColorPalette(newCurrentColorPalette);
    },
    [stateSvgEdit]
  );

  // const handleKeyDown = useCallback(
  //   (event: KeyboardEvent) => {
  //     const { key, ctrlKey, metaKey } = event;

  //     const isCommand = metaKey || ctrlKey;

  //     if (key === "k" && !isCommand) {
  //       event.preventDefault();
  //       stateSvgEdit.setToolActive(EnToolsSvgEditor.FILL_BUCKET);
  //     }
  //   },
  //   [stateSvgEdit]
  // );

  // useEffect(() => {
  //   document.addEventListener("keydown", handleKeyDown);

  //   return () => {
  //     document.removeEventListener("keydown", handleKeyDown);
  //   };
  // }, [handleKeyDown]);

  useEffect(() => {
    const svgElement = document.getElementById("svg-container-component");

    if (
      svgElement &&
      stateSvgEdit.toolActive === EnToolsSvgEditor.FILL_BUCKET
    ) {
      const paths = svgElement.querySelectorAll("path");

      const handleMouseDown = (event: MouseEvent) => {
        const target = event.target as SVGPathElement;

        if (target.tagName === "path") {
          handleSaveCurrentState();
          handlePathClick(event);
        } else {
          setMousedownOutPath(true);
        }
        setIsDragging(true);
      };

      const handleMouseUp = () => {
        setIsDragging(false);
        setMousedownOutPath(false);
      };

      const handleMouseMove = (event: MouseEvent) => {
        const target = event.target as SVGPathElement;

        if (isDragging && target.tagName === "path") {
          if (mousedownOutPath) {
            handleSaveCurrentState();
            setMousedownOutPath(false);
          }

          handlePathClick(event);
        }
      };

      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("mousedown", handleMouseDown);
      document.addEventListener("mousemove", handleMouseMove);

      paths.forEach((path: SVGPathElement) => {
        const pathId = path.getAttribute("id");
        if (stateSvgEdit.pathColors[pathId!]) {
          path.setAttribute("fill", stateSvgEdit.pathColors[pathId!]);
        }

        // path.addEventListener("click", handlePathClick);
        path.addEventListener("mouseenter", (e) => handleMouseEnter(e));
        path.addEventListener("mouseleave", (e) => handleMouseLeave(e));
      });

      return () => {
        document.removeEventListener("mouseup", handleMouseUp);
        document.removeEventListener("mousedown", handleMouseDown);
        document.removeEventListener("mousemove", handleMouseMove);

        paths.forEach((path) => {
          // path.removeEventListener("click", handlePathClick);
          path.removeEventListener("mouseenter", (e) => handleMouseEnter(e));
          path.removeEventListener("mouseleave", (e) => handleMouseLeave(e));
        });
      };
    }
  }, [
    isDragging,
    stateSvgEdit,
    mousedownOutPath,
    stateSvgEdit.svgContent,
    stateSvgEdit.pathColors,
    stateSvgEdit.toolActive,
    handlePathClick,
    handleSaveCurrentState,
  ]);

  return (
    <Popover open={true}>
      <PopoverTrigger className="border-none focus:outline-none">
        {tutorial ? (
          <ToolTutorialHoverCard toolName={EnToolsSvgEditor.FILL_BUCKET}>
            <ButtonTool toolName={EnToolsSvgEditor.FILL_BUCKET} />
          </ToolTutorialHoverCard>
        ) : (
          <TooltipItemTool toolName={EnToolsSvgEditor.FILL_BUCKET}>
            <ButtonTool toolName={EnToolsSvgEditor.FILL_BUCKET} />
          </TooltipItemTool>
        )}
      </PopoverTrigger>
      {stateSvgEdit.toolActive === EnToolsSvgEditor.FILL_BUCKET && (
        <PopoverContent
          id="hex-color-container"
          className="p-0 w-fit rounded-lg"
          side="top"
          sideOffset={20}
          avoidCollisions={false}
        >
          <ColorPicker type="tool" />
        </PopoverContent>
      )}
    </Popover>
  );
};

export default FillBucketTool;
