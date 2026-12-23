"use client";

import { useEffect, useState } from "react";

import ItemSvgCanvas from "../fragments/items/ItemSvgCanvas";
import CustomCursorSvgEditor from "../fragments/items/CustomCursorSvgEditor";

import InteractiveGradientBlobs from "@/components/pages/onboarding/fragments/InteractiveGradientBlobs";

import { ConfToolSvgDatas } from "@/config/svgEditor";

import { EnAspectRatio } from "@/types/styles";

import { cn } from "@/lib/utils";
import { calculateAspectRatio } from "@/utils/common/specify";

import { useSvgEditStore } from "@/store/SvgStore";

interface ISvgCanvasProps {
  aspectRatio: EnAspectRatio;
}

const SvgCanvas = (props: ISvgCanvasProps) => {
  const { svgContent, toolActive } = useSvgEditStore((state) => state);

  const [ratio, setRatio] = useState<string>("");

  useEffect(() => {
    const svgContainerElement = document.getElementById(
      "svgContainerComponent",
    );

    if (!svgContainerElement) return;

    const svg = svgContainerElement.querySelector("svg");

    if (!svg) return;

    const widthAttr = svg.getAttribute("width");
    const heightAttr = svg.getAttribute("height");

    let width = widthAttr ? parseInt(widthAttr, 10) : null;
    let height = heightAttr ? parseInt(heightAttr, 10) : null;

    if (!width && !height) {
      width = props.aspectRatio === EnAspectRatio.LANDSCAPE ? 1920 : 1080;
      height = props.aspectRatio === EnAspectRatio.PORTRAIT ? 1920 : 1080;
    }

    const getRatio = calculateAspectRatio(
      width!.toString(),
      height!.toString(),
    );

    setRatio(getRatio);
  }, [props.aspectRatio, svgContent]);

  return (
    <>
      <CustomCursorSvgEditor
        Icon={
          ConfToolSvgDatas.find((item) => item.name === toolActive)!.IconCursor
        }
      />
      <div
        id="svg-container-wrapper"
        className="p-2 size-fit bg-background rounded sm:p-3 maxWidth:p-4"
      >
        <div
          id="svgContainer"
          className={cn(
            "svg_edit-container overflow-clip relative rounded-sm",
            ratio,
            props.aspectRatio === EnAspectRatio.LANDSCAPE
              ? "w-[300px] h-fit aspect-video sm:w-[520px] lg:w-[660px] lg:landscape:w-[540px] xl:landscape:w-[600px] xl:landscape:mouse:w-[500px] maxWidth:landscape:mouse:w-[760px] 2MaxWidth:landscape:mouse:w-[960px]"
              : props.aspectRatio === EnAspectRatio.PORTRAIT
                ? "w-fit h-[380px] aspect-[9/16] sm:h-[560px] lg:h-[720px] lg:landscape:h-[480px] xl:landscape:h-[680px] xl:landscape:mouse:h-[500px] maxWidth:landscape:mouse:h-[740px] 2MaxWidth:landscape:mouse:h-[940px]"
                : "size-[300px] aspect-square sm:size-[480px] lg:size-[600px] lg:landscape:size-[400px] xl:landscape:size-[550px] xl:landscape:mouse:size-[450px] maxWidth:landscape:mouse:size-[700px] 2MaxWidth:landscape:mouse:size-[900px]",
          )}
        >
          {/* {!svgContent && (
            <div className="absolute z-10 left-0 inset-0 flex justify-center items-center bg-surface-background !rounded-none">
              <InteractiveGradientBlobs
                className="!absolute inset-0 w-full h-full"
                opacityMultiplier={1.35}
                sizeMultiplier={1.35}
                autoMove={true}
              />
              <span className="relative z-10 inline-block text-xxs font-medium text-foreground text-center mxs:w-[90%] sm:w-4/5 sm:text-xs lg:text-sm">
                Please wait while we vectorise your image for a better
                experience
              </span>
            </div>
          )} */}
          <div
            className={cn(
              "absolute z-10 left-0 inset-0 flex justify-center items-center bg-surface-background !rounded-none transition-all duration-300",
              !svgContent
                ? "opacity-100"
                : "!pointer-events-none opacity-0 delay-1000",
            )}
          >
            <InteractiveGradientBlobs
              className="!absolute inset-0 w-full h-full"
              opacityMultiplier={1.35}
              sizeMultiplier={1.35}
              autoMove={true}
            />
            <span className="relative z-10 inline-block text-xxs font-medium text-foreground text-center mxs:w-[90%] sm:w-4/5 sm:text-xs lg:text-sm">
              Please wait while we vectorise your image for a better experience
            </span>
          </div>
          <div
            id="svgContainerComponent"
            className={cn(
              "relative flex justify-center items-center size-full",
            )}
          >
            <ItemSvgCanvas />
          </div>
        </div>
      </div>
    </>
  );
};

export default SvgCanvas;
