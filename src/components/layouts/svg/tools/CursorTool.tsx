"use client";

import { useCallback, useEffect } from "react";

import ButtonTool from "../fragments/buttons/ButtonTool";
import TooltipItemTool from "../fragments/tooltip/TooltipItemTool";
import ToolTutorialHoverCard from "../fragments/tooltip/ToolTutorialHoverCard";

import { ConfToolsCompatibleWithMagnifier } from "@/config/svgEditor";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { handleMouseEnter, handleMouseLeave } from "@/utils/svg/utils";

import { useSvgEditStore } from "@/store/SvgStore";
import { useTutorialStore } from "@/store/tutorialStore";

const CursorTool = () => {
  const {
    svgContent,
    toolActive,
    pathColors,
    setToolActive,
    selectedPathIds,
    setSelectedColor,
    setSelectedPathIds,
  } = useSvgEditStore((state) => state);

  const { tutorial } = useTutorialStore((state) => state);

  const handlePathClick = useCallback(
    (event: any) => {
      const pathId = event.target.getAttribute("id");
      const pathColor = event.target.getAttribute("fill");

      if (event.ctrlKey || event.metaKey) {
        if (selectedPathIds.includes(pathId)) {
          const newSelectedPathIds = selectedPathIds.filter(
            (id) => id !== pathId
          );
          setSelectedPathIds(newSelectedPathIds);
        } else {
          const newSelectedPathIds = [...selectedPathIds, pathId];
          setSelectedPathIds(newSelectedPathIds);
        }
      } else {
        setSelectedPathIds([pathId]);
      }

      setSelectedColor(pathColor);

      if (!ConfToolsCompatibleWithMagnifier.includes(toolActive)) {
        setToolActive(EnToolsSvgEditor.CURSOR);
      }
    },
    [
      toolActive,
      setToolActive,
      selectedPathIds,
      setSelectedColor,
      setSelectedPathIds,
    ]
  );

  // const handleKeyDown = useCallback(
  //   (event: KeyboardEvent) => {
  //     const { key, ctrlKey, metaKey } = event;

  //     const isCommand = metaKey || ctrlKey;

  //     if (key === "v" && !isCommand) {
  //       event.preventDefault();
  //       setToolActive(EnToolsSvgEditor.CURSOR);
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

    if (svgElement && !ConfToolsCompatibleWithMagnifier.includes(toolActive)) {
      const paths = svgElement.querySelectorAll("path");

      paths.forEach((path: SVGPathElement) => {
        const pathId = path.getAttribute("id");
        if (pathColors[pathId!]) {
          path.setAttribute("fill", pathColors[pathId!]);
        }

        path.addEventListener("click", handlePathClick);
        path.addEventListener("mouseenter", handleMouseEnter);
        path.addEventListener("mouseleave", handleMouseLeave);
      });

      return () => {
        paths.forEach((path) => {
          path.removeEventListener("click", handlePathClick);
          path.removeEventListener("mouseenter", handleMouseEnter);
          path.removeEventListener("mouseleave", handleMouseLeave);
        });
      };
    }
  }, [handlePathClick, pathColors, toolActive, svgContent]);

  return tutorial ? (
    <ToolTutorialHoverCard toolName={EnToolsSvgEditor.CURSOR}>
      <ButtonTool toolName={EnToolsSvgEditor.CURSOR} />
    </ToolTutorialHoverCard>
  ) : (
    <TooltipItemTool toolName={EnToolsSvgEditor.CURSOR}>
      <ButtonTool toolName={EnToolsSvgEditor.CURSOR} />
    </TooltipItemTool>
  );
};

export default CursorTool;
