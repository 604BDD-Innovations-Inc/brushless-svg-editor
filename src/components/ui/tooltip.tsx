// Stand-in for the shadcn/ui (Radix) Tooltip. It shows the content on hover with CSS only.
// Props the Radix version takes (delayDuration, side, sideOffset) are accepted and ignored.
import * as React from "react";

import { cn } from "@/lib/utils";

export const TooltipProvider = ({
  children,
}: {
  children: React.ReactNode;
  delayDuration?: number;
}) => <>{children}</>;

export const Tooltip = ({
  children,
}: {
  children: React.ReactNode;
  delayDuration?: number;
}) => <span className="group/tt relative inline-flex [&:has(>.w-full)]:flex [&:has(>.w-full)]:w-full">
    {children}
  </span>;

export const TooltipTrigger = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => <span className={cn("inline-flex", className)}>{children}</span>;

export const TooltipContent = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
  side?: string;
  sideOffset?: number;
}) => (
  <span className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 hidden -translate-x-1/2 group-hover/tt:block">
    <span
      className={cn(
        "whitespace-nowrap rounded-md border bg-background px-3 py-1.5 text-sm text-foreground shadow-md",
        className
      )}
    >
      {children}
    </span>
  </span>
);
