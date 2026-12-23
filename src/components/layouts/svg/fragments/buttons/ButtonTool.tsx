"use client";

import { Button } from "@/components/ui/button";

import { ConfToolSvgDatas } from "@/config/svgEditor";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { cn } from "@/lib/utils";

import { useSvgEditStore } from "@/store/SvgStore";

interface ToolSvgProps {
  toolName: EnToolsSvgEditor;
}

const ButtonTool = (props: ToolSvgProps) => {
  const { svgContent, toolActive, setToolActive, setSelectedPathIds } =
    useSvgEditStore((state) => state);

  const tool = ConfToolSvgDatas.find((item) => item.name === props.toolName)!;

  const handleToolClick = () => {
    if (props.toolName === EnToolsSvgEditor.MAGNIFIER) return;

    setToolActive(props.toolName);
    setSelectedPathIds([]);
  };

  return (
    <Button
      className={cn(
        "cursor-pointer flex justify-center items-center p-1.5 size-fit aspect-square bg-transparent rounded transition-all duration-300 focus-visible:ring-0 hover:bg-foreground/15 sm:p-2 sm:rounded-md",
        toolActive === props.toolName ? "bg-foreground/15" : "bg-transparent"
      )}
      disabled={toolActive === props.toolName || !svgContent.length}
      onClick={handleToolClick}
    >
      <tool.Icon className="size-3.5 fill-foreground sm:size-5" />
    </Button>
  );
};

export default ButtonTool;
