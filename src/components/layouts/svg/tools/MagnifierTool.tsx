"use client";

import { useState } from "react";

import ButtonTool from "../fragments/buttons/ButtonTool";
import MagnifierItem from "../fragments/items/MagnifierItem";
import TooltipItemTool from "../fragments/tooltip/TooltipItemTool";
import ToolTutorialHoverCard from "../fragments/tooltip/ToolTutorialHoverCard";

import { ConfToolsCompatibleWithMagnifier } from "@/config/svgEditor";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { cn } from "@/lib/utils";

import { useSvgEditStore } from "@/store/SvgStore";
import { useTutorialStore } from "@/store/tutorialStore";

const MagnifierTool = () => {
  const { tutorial } = useTutorialStore((state) => state);
  const { toolActive } = useSvgEditStore((state) => state);

  const [isMagnifierActive, setIsMagnifierActive] = useState<boolean>(false);

  // const handleKeyDown = useCallback(
  //   (event: KeyboardEvent) => {
  //     const { key, ctrlKey, metaKey } = event;

  //     const isCommand = metaKey || ctrlKey;

  //     if (key === "m" && !isCommand) {
  //       event.preventDefault();
  //       setIsMagnifierActive(!isMagnifierActive);
  //     }
  //   },
  //   [isMagnifierActive]
  // );

  // useEffect(() => {
  //   document.addEventListener("keydown", handleKeyDown);

  //   return () => {
  //     document.removeEventListener("keydown", handleKeyDown);
  //   };
  // }, [handleKeyDown]);

  return (
    <>
      <button
        className={cn(
          "hidden size-fit rounded-md xl:landscape:block",
          isMagnifierActive ? "bg-foreground/15" : "bg-transparent"
        )}
        onClick={() => setIsMagnifierActive(!isMagnifierActive)}
      >
        {tutorial ? (
          <ToolTutorialHoverCard toolName={EnToolsSvgEditor.MAGNIFIER}>
            <ButtonTool toolName={EnToolsSvgEditor.MAGNIFIER} />
          </ToolTutorialHoverCard>
        ) : (
          <TooltipItemTool toolName={EnToolsSvgEditor.MAGNIFIER}>
            <ButtonTool toolName={EnToolsSvgEditor.MAGNIFIER} />
          </TooltipItemTool>
        )}
      </button>
      {isMagnifierActive &&
        ConfToolsCompatibleWithMagnifier.includes(toolActive) && (
          <MagnifierItem />
        )}
    </>
  );
};

export default MagnifierTool;
