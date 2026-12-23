"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef } from "react";

import { BiSolidTrashAlt } from "react-icons/bi";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { handleDeletePath } from "@/utils/svg/utils";
import { saveCurrentState } from "@/utils/svg/undoRedo";

import { cn } from "@/lib/utils";

import { useSvgEditStore } from "@/store/SvgStore";

const SvgPathPreview = dynamic(() => import("./SvgPathPreview"), {
  ssr: false,
});

interface ItemLayerPathProps {
  pathId: string;
}

const ItemLayerPath = (props: ItemLayerPathProps) => {
  const stateSvgEdit = useSvgEditStore((state) => state);

  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = (pathId: string) => {
    const svgElement = document.querySelector("#svgContainer svg");

    if (svgElement) {
      const pathElement = svgElement.querySelector(`#${pathId}`);

      if (pathElement) {
        pathElement.classList.add("stroke-hover");
      }
    }
  };
  const handleMouseLeave = (pathId: string) => {
    const svgElement = document.querySelector("#svgContainer svg");

    if (svgElement) {
      const pathElement = svgElement.querySelector(`#${pathId}`);

      if (pathElement) {
        pathElement.classList.remove("stroke-hover");
      }
    }
  };

  const handleSaveCurrentState = useCallback(() => {
    saveCurrentState(stateSvgEdit);
  }, [stateSvgEdit]);

  const handleDeletePathAction = useCallback(
    (e: any, pathId?: string | any) => {
      handleSaveCurrentState();
      handleDeletePath(e, stateSvgEdit, pathId);
    },
    [handleSaveCurrentState, stateSvgEdit]
  );

  const handleClickPath = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    pathId: string
  ) => {
    if (event.ctrlKey || event.metaKey) {
      if (stateSvgEdit.selectedPathIds.includes(pathId)) {
        const newSelectedPathIds = stateSvgEdit.selectedPathIds.filter(
          (id) => id !== pathId
        );
        stateSvgEdit.setSelectedPathIds(newSelectedPathIds);
      } else {
        const newSelectedPathIds = [...stateSvgEdit.selectedPathIds, pathId];
        stateSvgEdit.setSelectedPathIds(newSelectedPathIds);
      }
    } else {
      stateSvgEdit.setSelectedPathIds([pathId]);
    }
    stateSvgEdit.setSelectedColor(stateSvgEdit.pathColors[pathId]);
  };

  useEffect(() => {
    if (
      stateSvgEdit.selectedPathIds.length === 1 &&
      stateSvgEdit.selectedPathIds[0] === props.pathId &&
      itemRef.current
    ) {
      const width = window.innerWidth;
      const targetElement = document.getElementById("overlay-layering");
      const dataState = targetElement?.getAttribute("data-state");

      if (width < 1280) {
        setTimeout(
          () => {
            itemRef.current!.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          },
          dataState === "open" ? 0 : 350
        );

        setTimeout(() => {
          if (targetElement) {
            targetElement.setAttribute("data-state", "open");

            const event = new CustomEvent("dataStateChange", {
              detail: { state: "open" },
            });
            targetElement.dispatchEvent(event);
          }
        }, 1);
      } else {
        itemRef.current!.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  }, [stateSvgEdit.selectedPathIds, props.pathId]);

  return (
    <TooltipProvider delayDuration={500}>
      <Tooltip>
        <TooltipTrigger className="group w-full h-fit text-left">
          <div
            ref={itemRef}
            className={cn(
              "group cursor-pointer grid grid-cols-[auto_1fr_auto] items-center gap-x-3 p-2 w-full h-fit border rounded-md transition-all duration-300 hover:border-accent lg:p-2.5",
              stateSvgEdit.selectedPathIds.length >= 1 &&
                stateSvgEdit.selectedPathIds.includes(props.pathId)
                ? "bg-accent/25 border-accent"
                : "bg-transparent border-transparent"
            )}
            onMouseEnter={() => handleMouseEnter(props.pathId)}
            onMouseLeave={() => handleMouseLeave(props.pathId)}
            onClick={(e) => {
              handleClickPath(e, props.pathId);
              stateSvgEdit.setToolActive(EnToolsSvgEditor.CURSOR);
            }}
          >
            <div className="relative size-6 sm:size-7 lg:size-8">
              <div className="size-full transition-all duration-200 group-hover:scale-125">
                <SvgPathPreview
                  pathId={props.pathId}
                  pathColors={stateSvgEdit.pathColors}
                />
              </div>
            </div>
            <p className="w-full h-fit text-xxs text-foreground text-left sm:text-xs lg:text-sm">
              {props.pathId}
            </p>
            {stateSvgEdit.selectedPathIds.length === 1 &&
              stateSvgEdit.selectedPathIds[0] === props.pathId && (
                <Button
                  className="flex justify-center items-center p-1 size-fit bg-transparent fill-gray-400 rounded transition-all duration-300 focus-visible:ring-0 hover:bg-transparent hover:mouse:bg-foreground/15 hover:mouse:fill-foreground"
                  onClick={(e) => handleDeletePathAction(e, props.pathId)}
                >
                  <BiSolidTrashAlt className="size-3.5 fill-inherit sm:size-5" />
                </Button>
              )}
          </div>
        </TooltipTrigger>
        <TooltipContent className="hidden w-56 mouse:flex">
          <div className="flex justify-between items-center w-full">
            <h1 className="text-sm text-foreground">Multi-Select (hold)</h1>
            <span className="inline-block py-0.5 px-2.5 size-fit bg-gray-200 text-sm font-medium capitalize rounded">
              ctrl/⌘
            </span>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default ItemLayerPath;
