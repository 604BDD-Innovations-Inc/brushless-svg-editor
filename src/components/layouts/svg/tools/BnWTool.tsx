"use client";

import { toast } from "sonner";
//@ts-ignore

import ButtonTool from "../fragments/buttons/ButtonTool";
import TooltipItemTool from "../fragments/tooltip/TooltipItemTool";
import ToolTutorialHoverCard from "../fragments/tooltip/ToolTutorialHoverCard";

import {
  AlertDialog,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";

import { errors } from "@/config/errors";

import { EnApiResponseStatus } from "@/types/api";
import { EnToolsSvgEditor } from "@/types/svgEditor";

import { getFileFromSVG } from "@/utils/svg/utils";
import { convertToSVGWithFallback } from "@/utils/conversion/image";

import { useSvgEditStore } from "@/store/SvgStore";
import { useTutorialStore } from "@/store/tutorialStore";

const BnWTool = () => {
  const { tutorial } = useTutorialStore((state) => state);
  const {
    style,
    undoStack,
    aspectRatio,
    setOriginalSVGContent,
    setSvgContent,
    resetState,
  } = useSvgEditStore((state) => state);

  const handleSubmitBnW = async () => {
    const svgElement = document.querySelector("#svgContainer svg");
    const svgContent = svgElement?.outerHTML!;

    //to show loading
    setSvgContent("");

    if (!svgElement) {
      toast.error(errors.SVG_BW_CONVERSION_FAILED_LOCAL);
      setSvgContent(svgContent);
      return;
    }

    if (undoStack.length > 0) {
      const originalColors = undoStack[0].pathColors;
      const paths = svgElement.querySelectorAll("path");

      paths.forEach((path: SVGPathElement) => {
        const pathId = path.getAttribute("id");
        if (originalColors[pathId!]) {
          path.setAttribute("fill", originalColors[pathId!]);
        }
      });
    }

    const file = await getFileFromSVG(
      svgElement.outerHTML,
      "png",
      true,
      aspectRatio
    );

    const response = await convertToSVGWithFallback(file as File, {
      style: style as string,
      colorMode: "binary",
      optimizeForEditor: true,
    });

    if (response.status !== EnApiResponseStatus.Success) {
      toast.error(errors.SVG_BW_CONVERSION_FAILED_REMOTE);
      setSvgContent(svgContent);
      return;
    }

    resetState();
    setOriginalSVGContent(response.data!);
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        {tutorial ? (
          <ToolTutorialHoverCard toolName={EnToolsSvgEditor.BNW}>
            <ButtonTool toolName={EnToolsSvgEditor.BNW} />
          </ToolTutorialHoverCard>
        ) : (
          <TooltipItemTool toolName={EnToolsSvgEditor.BNW}>
            <ButtonTool toolName={EnToolsSvgEditor.BNW} />
          </TooltipItemTool>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent className="w-3/4 rounded-lg">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xs sm:text-sm lg:text-base">
            {" "}
            Are you absolutely sure?
          </AlertDialogTitle>
          <AlertDialogDescription className="!text-xxs text-foreground sm:!text-xs lg:!text-sm">
            This action will trace your image in BnW tones. This action cannot
            be undone. Proceed?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="py-1.5 h-fit text-xxs transition-all duration-300 hover:bg-destructive hover:text-destructive-foreground sm:py-2 sm:px-6 sm:text-xs lg:text-sm">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="py-1.5 h-fit !text-xxs text-background transition-all duration-300 hover:bg-foreground/75 sm:py-2 sm:px-6 sm:!text-xs lg:!text-sm"
            onClick={handleSubmitBnW}
          >
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default BnWTool;
