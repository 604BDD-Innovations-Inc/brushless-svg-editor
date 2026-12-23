"use client";

import BnWTool from "./BnWTool";
import CursorTool from "./CursorTool";
import EraserTool from "./EraserTool";
import ReduceTool from "./ReduceTool";
import MagnifierTool from "./MagnifierTool";
import EyeDropperTool from "./EyeDropperTool";
import FillBucketTool from "./FillBucketTool";

import { useSvgEditStore } from "@/store/SvgStore";

const ToolMenu = () => {
  const { colorMode } = useSvgEditStore((state) => state);

  return (
    <div
      id="tool-menu-container"
      className="relative flex items-center size-fit bg-background rounded-lg"
    >
      <div
        id="list-tool-menu"
        className="flex items-center gap-x-1 p-1.5 size-fit sm:gap-x-2 sm:p-2.5"
      >
        <CursorTool />
        <EraserTool />
        <EyeDropperTool />
        <FillBucketTool />
        <MagnifierTool />
        {colorMode === "color" && (
          <>
            <ReduceTool />
            <BnWTool />
            {/* {!!(aspectRatio === AspectRatio.SQUARE) && <BnWTool />} */}
            {/* {bnwAllowedStyles.includes(style as GenerationStyle) && <BnWTool />} */}
          </>
        )}
      </div>
      {/* Brushless shows the tutorial toggle (MarkInfoButton) here. Tutorials are off, so it is left out. */}
    </div>
  );
};

export default ToolMenu;
