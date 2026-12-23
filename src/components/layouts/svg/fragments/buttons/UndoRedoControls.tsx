"use client";

import { useCallback, useEffect } from "react";

import { BiRedo, BiUndo } from "react-icons/bi";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { cn } from "@/lib/utils";
import { handleRedo, handleUndo } from "@/utils/svg/undoRedo";

import { useSvgEditStore } from "@/store/SvgStore";

const UndoRedoControls = () => {
  const stateSvgEdit = useSvgEditStore((state) => state);

  const handleUndoAction = useCallback(() => {
    handleUndo(stateSvgEdit);
  }, [stateSvgEdit]);
  const handleRedoAction = useCallback(() => {
    handleRedo(stateSvgEdit);
  }, [stateSvgEdit]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const { key, ctrlKey, shiftKey, metaKey } = event;

      const isCommand = metaKey || ctrlKey;

      if (
        isCommand &&
        key === "z" &&
        !shiftKey &&
        stateSvgEdit.toolActive !== EnToolsSvgEditor.REDUCE
      ) {
        event.preventDefault();
        handleUndoAction();
      } else if (
        ((isCommand && key === "y") ||
          (isCommand && shiftKey && key === "z")) &&
        stateSvgEdit.toolActive !== EnToolsSvgEditor.REDUCE
      ) {
        event.preventDefault();
        handleRedoAction();
      }
    },
    [handleRedoAction, handleUndoAction, stateSvgEdit]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div className="flex items-center gap-x-0.5 size-fit">
      <TooltipUndoRedo label="Undo" shortcut="ctrl/⌘ + z" className="w-40">
        <Button
          className="cursor-pointer flex justify-center items-center p-0.5 size-fit aspect-square bg-transparent text-foreground rounded transition-all duration-300 focus-visible:ring-0 disabled:text-gray-400 disabled:hover:bg-transparent hover:bg-foreground/15 sm:p-1 sm:rounded-md"
          disabled={
            stateSvgEdit.undoStack.length === 0 ||
            stateSvgEdit.toolActive === EnToolsSvgEditor.REDUCE
          }
          onClick={handleUndoAction}
        >
          <BiUndo className="size-4 fill-foreground sm:size-5 lg:size-6" />
        </Button>
      </TooltipUndoRedo>
      <TooltipUndoRedo
        label="Redo"
        shortcut="ctrl/⌘ + shift + z"
        className="w-52"
      >
        <Button
          className="cursor-pointer flex justify-center items-center p-0.5 size-fit aspect-square bg-transparent text-foreground rounded transition-all duration-300 focus-visible:ring-0 disabled:text-gray-400 disabled:hover:bg-transparent hover:bg-foreground/15 sm:p-1 sm:rounded-md"
          disabled={
            stateSvgEdit.redoStack.length === 0 ||
            stateSvgEdit.toolActive === EnToolsSvgEditor.REDUCE
          }
          onClick={handleRedoAction}
        >
          <BiRedo className="size-4 fill-foreground sm:size-5 lg:size-6" />
        </Button>
      </TooltipUndoRedo>
    </div>
  );
};

export default UndoRedoControls;

const TooltipUndoRedo = (props: {
  label: string;
  shortcut: string;
  className: string;
  children: React.ReactNode;
}) => {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger>{props.children}</TooltipTrigger>
        <TooltipContent className={cn("hidden mouse:flex", props.className)}>
          <div className="flex justify-between items-center w-full">
            <h1 className="text-sm text-foreground">{props.label}</h1>
            <span className="inline-block py-0.5 px-2.5 size-fit bg-gray-200 text-sm font-medium capitalize rounded">
              {props.shortcut}
            </span>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
