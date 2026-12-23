"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { ConfToolSvgDatas } from "@/config/svgEditor";

interface ToolSvgProps {
  toolName: string;
  children: React.ReactNode;
}

const TooltipItemTool = (props: ToolSvgProps) => {
  const tool = ConfToolSvgDatas.find((item) => item.name === props.toolName)!;

  return (
    <TooltipProvider>
      <Tooltip delayDuration={100}>
        <TooltipTrigger>{props.children}</TooltipTrigger>
        <TooltipContent className="flex items-center gap-x-2 lg:hidden">
          <p>{tool.label}</p>
          {/* {!!tool.shortcut?.length && (
              <span className="inline-block py-0.5 px-2.5 size-fit bg-gray-200 text-xs font-medium uppercase rounded">
                {tool.shortcut}
              </span>
            )} */}
        </TooltipContent>
        <TooltipContent
          className="hidden items-center gap-x-2 lg:flex"
          side="top"
          sideOffset={12}
        >
          <p className="text-xs text-foreground sm:text-sm">{tool.label}</p>
          {/* {!!tool.shortcut?.length && (
              <span className="inline-block py-0.5 px-2.5 size-fit bg-gray-200 text-xs font-medium uppercase rounded">
                {tool.shortcut}
              </span>
            )} */}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default TooltipItemTool;
