"use client";

import { createPortal } from "react-dom";

import TransientTool from "./TransientTool";
import ButtonTool from "../fragments/buttons/ButtonTool";
import TooltipItemTool from "../fragments/tooltip/TooltipItemTool";
import ReduceColorSlider from "../fragments/sliders/ReduceColorSilder";
import ToolTutorialHoverCard from "../fragments/tooltip/ToolTutorialHoverCard";

import { useSvgEditStore } from "@/store/SvgStore";
import { useTutorialStore } from "@/store/tutorialStore";
import { EnToolsSvgEditor } from "@/types/svgEditor";

const ReduceTool = () => {
  const { tutorial } = useTutorialStore((state) => state);
  const { toolActive, setToolActive } = useSvgEditStore((state) => state);

  // const handleKeyDown = useCallback(
  //   (event: KeyboardEvent) => {
  //     const { key, ctrlKey, metaKey } = event;

  //     const isCommand = metaKey || ctrlKey;

  //     if (key === "r" && !isCommand) {
  //       event.preventDefault();
  //       setToolActive(EnToolsSvgEditor.REDUCE);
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

  return (
    <>
      {tutorial ? (
        <ToolTutorialHoverCard toolName={EnToolsSvgEditor.REDUCE}>
          <ButtonTool toolName={EnToolsSvgEditor.REDUCE} />
        </ToolTutorialHoverCard>
      ) : (
        <TooltipItemTool toolName={EnToolsSvgEditor.REDUCE}>
          <ButtonTool toolName={EnToolsSvgEditor.REDUCE} />
        </TooltipItemTool>
      )}
      {toolActive === EnToolsSvgEditor.REDUCE &&
        createPortal(
          <div
            className="absolute left-1/2 -translate-x-1/2 w-[300px] h-fit bg-background rounded-lg sm:w-[480px] lg:w-[600px]  lg:landscape:w-[400px] xl:landscape:w-[550px] xl:landscape:mouse:w-[450px] maxWidth:landscape:mouse:w-[700px] 2MaxWidth:landscape:mouse:w-[900px]"
            style={{
              bottom: "calc(100% + 10px)",
            }}
          >
            <TransientTool tool={ReduceColorSlider} />
          </div>,
          document.getElementById("tool-menu-container")!
        )}
    </>
  );
};

export default ReduceTool;
