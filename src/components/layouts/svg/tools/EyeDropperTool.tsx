"use client";

import { useCallback, useEffect } from "react";

import ButtonTool from "../fragments/buttons/ButtonTool";
import TooltipItemTool from "../fragments/tooltip/TooltipItemTool";
import ToolTutorialHoverCard from "../fragments/tooltip/ToolTutorialHoverCard";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { handleMouseEnter, handleMouseLeave } from "@/utils/svg/utils";

import { useSvgEditStore } from "@/store/SvgStore";
import { useTutorialStore } from "@/store/tutorialStore";

const EyeDropperTool = () => {
  const { tutorial } = useTutorialStore((state) => state);
  const { toolActive, pathColors, setToolActive, setSelectedColor } =
    useSvgEditStore((state) => state);

  const handlePathClick = useCallback(
    (event: any) => {
      const pathColor = event.target.getAttribute("fill");

      setSelectedColor(pathColor);
      setToolActive(EnToolsSvgEditor.FILL_BUCKET);
    },
    [setSelectedColor, setToolActive]
  );

  // const handleKeyDown = useCallback(
  //   (event: KeyboardEvent) => {
  //     const { key, ctrlKey, metaKey } = event;

  //     const isCommand = metaKey || ctrlKey;

  //     if (key === "i" && !isCommand) {
  //       event.preventDefault();
  //       setToolActive(EnToolsSvgEditor.EYE_DROPPER);
  //     }
  //   },
  //   [setToolActive]
  // );

  // useEffect(() => {
  //   document.addEventListener("keydown", handleKeyDown);

  //   return () => {
  //     document.removeEventListener("keydown", handleKeyDown);
  //   };
  // }, [handleKeyDown]);

  useEffect(() => {
    const svgElement = document.getElementById("svg-container-component");

    if (svgElement && toolActive === EnToolsSvgEditor.EYE_DROPPER) {
      const paths = svgElement.querySelectorAll("path");

      paths.forEach((path: SVGPathElement) => {
        const pathId = path.getAttribute("id");
        if (pathColors[pathId!]) {
          path.setAttribute("fill", pathColors[pathId!]);
        }

        path.addEventListener("click", handlePathClick);
        path.addEventListener("mouseenter", (e) => handleMouseEnter(e));
        path.addEventListener("mouseleave", (e) => handleMouseLeave(e));
      });

      return () => {
        paths.forEach((path) => {
          path.removeEventListener("click", handlePathClick);
          path.removeEventListener("mouseenter", (e) => handleMouseEnter(e));
          path.removeEventListener("mouseleave", (e) => handleMouseLeave(e));
        });
      };
    }
  }, [pathColors, toolActive, handlePathClick]);

  return tutorial ? (
    <ToolTutorialHoverCard toolName={EnToolsSvgEditor.EYE_DROPPER}>
      <ButtonTool toolName={EnToolsSvgEditor.EYE_DROPPER} />
    </ToolTutorialHoverCard>
  ) : (
    <TooltipItemTool toolName={EnToolsSvgEditor.EYE_DROPPER}>
      <ButtonTool toolName={EnToolsSvgEditor.EYE_DROPPER} />
    </TooltipItemTool>
  );
};

export default EyeDropperTool;
