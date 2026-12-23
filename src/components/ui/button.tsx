// Stand-in for the shadcn/ui Button used in Brushless. Same props, simpler styling.
import * as React from "react";

import { cn } from "@/lib/utils";

export const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, type = "button", ...props }, ref) => (
  <button
    ref={ref}
    type={type}
    className={cn(
      "inline-flex items-center justify-center text-sm font-medium disabled:pointer-events-none disabled:opacity-60",
      className
    )}
    {...props}
  />
));
Button.displayName = "Button";
