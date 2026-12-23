// Stand-in for the shadcn/ui (Radix) AlertDialog: a confirm box drawn in the page.
"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

const Ctx = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
}>({ open: false, setOpen: () => {} });

export const AlertDialog = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = React.useState(false);
  return <Ctx.Provider value={{ open, setOpen }}>{children}</Ctx.Provider>;
};

export const AlertDialogTrigger = ({ children }: { children: React.ReactNode }) => {
  const { setOpen } = React.useContext(Ctx);
  return (
    <span className="inline-flex" onClick={() => setOpen(true)}>
      {children}
    </span>
  );
};

export const AlertDialogContent = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  const { open } = React.useContext(Ctx);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/40">
      <div
        role="alertdialog"
        className={cn("max-w-lg bg-background p-6 shadow-xl", className)}
      >
        {children}
      </div>
    </div>
  );
};

type Box = { className?: string; children: React.ReactNode };

export const AlertDialogHeader = ({ className, children }: Box) => (
  <div className={cn("flex flex-col gap-2", className)}>{children}</div>
);
export const AlertDialogFooter = ({ className, children }: Box) => (
  <div className={cn("mt-5 flex justify-end gap-2", className)}>{children}</div>
);
export const AlertDialogTitle = ({ className, children }: Box) => (
  <h2 className={cn("font-semibold", className)}>{children}</h2>
);
export const AlertDialogDescription = ({ className, children }: Box) => (
  <p className={cn("text-muted-foreground", className)}>{children}</p>
);

export const AlertDialogCancel = ({ className, children }: Box) => {
  const { setOpen } = React.useContext(Ctx);
  return (
    <button
      type="button"
      className={cn("rounded-md border px-4", className)}
      onClick={() => setOpen(false)}
    >
      {children}
    </button>
  );
};

export const AlertDialogAction = ({
  className,
  children,
  onClick,
}: Box & { onClick?: () => void }) => {
  const { setOpen } = React.useContext(Ctx);
  return (
    <button
      type="button"
      className={cn("rounded-md bg-foreground px-4", className)}
      onClick={() => {
        setOpen(false);
        onClick?.();
      }}
    >
      {children}
    </button>
  );
};
