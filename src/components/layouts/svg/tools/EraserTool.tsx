"use client";

import { useCallback, useEffect, useState } from "react";

import { toast } from "sonner";

import ButtonTool from "../fragments/buttons/ButtonTool";
import TooltipItemTool from "../fragments/tooltip/TooltipItemTool";
import ToolTutorialHoverCard from "../fragments/tooltip/ToolTutorialHoverCard";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { saveCurrentState } from "@/utils/svg/undoRedo";
import {
  handleDeletePath,
  handleMouseEnter,
  handleMouseLeave,
} from "@/utils/svg/utils";

import { useSvgEditStore } from "@/store/SvgStore";
import { useTutorialStore } from "@/store/tutorialStore";

const EraserTool = () => {
  const stateSvgEdit = useSvgEditStore((state) => state);
  const { tutorial } = useTutorialStore((state) => state);

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [mousedownOutPath, setMousedownOutPath] = useState<boolean>(false);

  const handleSaveCurrentState = useCallback(
    () => saveCurrentState(stateSvgEdit),
    [stateSvgEdit]
  );

  const handlePathClick = useCallback(
    (e: any, pathId?: string | any) => {
      handleDeletePath(e, stateSvgEdit, pathId);
    },
    [stateSvgEdit]
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const { key, ctrlKey, metaKey } = event;

      const isCommand = metaKey || ctrlKey;

      const activeElement = document.activeElement;

      if (
        (key === "Delete" || key === "Backspace") &&
        activeElement &&
        activeElement.tagName !== "INPUT" &&
        activeElement.tagName !== "TEXTAREA" &&
        activeElement.tagName !== "SELECT"
      ) {
        event.preventDefault();

        if (stateSvgEdit.selectedPathIds.length <= 0) {
          toast.error("No path selected to delete!");
        } else {
          handleSaveCurrentState();
          handlePathClick(event, stateSvgEdit.selectedPathIds[0]);
        }
      }
      // else if (key === "e" && !isCommand) {
      //   event.preventDefault();
      //   stateSvgEdit.setToolActive(EnToolsSvgEditor.ERASER);
      // }
    },
    [handlePathClick, handleSaveCurrentState, stateSvgEdit]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  useEffect(() => {
    const svgElement = document.getElementById("svg-container-component");

    if (svgElement && stateSvgEdit.toolActive === EnToolsSvgEditor.ERASER) {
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

  return tutorial ? (
    <ToolTutorialHoverCard toolName={EnToolsSvgEditor.ERASER}>
      <ButtonTool toolName={EnToolsSvgEditor.ERASER} />
    </ToolTutorialHoverCard>
  ) : (
    <TooltipItemTool toolName={EnToolsSvgEditor.ERASER}>
      <ButtonTool toolName={EnToolsSvgEditor.ERASER} />
    </TooltipItemTool>
  );
};

export default EraserTool;
