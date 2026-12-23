// Stand-in for Brushless's BaseTooltip (a wrapper around the Radix tooltip).
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";

import { cn } from "@/lib/utils";

const BaseTooltip = (props: {
  className?: string;
  content: React.ReactNode;
  children: React.ReactNode;
}) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger className="size-fit">{props.children}</TooltipTrigger>
      <TooltipContent className={cn("p-2", props.className)}>
        {props.content}
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

export default BaseTooltip;
