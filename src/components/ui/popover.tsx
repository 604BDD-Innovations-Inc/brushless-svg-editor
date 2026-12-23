// Stand-in for the shadcn/ui (Radix) Popover. Content sits above the trigger.
import * as React from "react";

import { cn } from "@/lib/utils";

export const Popover = ({
  children,
}: {
  open?: boolean;
  children: React.ReactNode;
}) => <span className="relative inline-flex">{children}</span>;

export const PopoverTrigger = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => <span className={cn("inline-flex", className)}>{children}</span>;

export const PopoverContent = ({
  id,
  className,
  children,
  sideOffset = 0,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  side?: string;
  sideOffset?: number;
  avoidCollisions?: boolean;
}) => (
  <div
    id={id}
    className={cn(
      "absolute bottom-full left-1/2 z-50 -translate-x-1/2 border bg-background shadow-lg",
      className
    )}
    style={{ marginBottom: sideOffset }}
  >
    {children}
  </div>
);
