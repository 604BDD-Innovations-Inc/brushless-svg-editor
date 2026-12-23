"use client";

import { useEffect, useRef, useState } from "react";

import { BiLayer } from "react-icons/bi";
import { IoClose } from "react-icons/io5";

import LayerPath from "./LayerPath";
import LayerPalette from "./LayerPalette";
import ItemToolMenu from "../tools/ItemToolMenu";
import ColorPicker from "@/components/layouts/svg/fragments/items/ColorPicker";
import UndoRedoControls from "../fragments/buttons/UndoRedoControls";

import { useSvgEditStore } from "@/store/SvgStore";

const Layering = () => {
  const { uniqueColors } = useSvgEditStore((state) => state);

  const popoverRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const elementId = "overlay-layering";

  const handleClickOutside = (event: MouseEvent) => {
    if (
      popoverRef.current &&
      !popoverRef.current.contains(event.target as Node) &&
      buttonRef.current &&
      !buttonRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const targetElement = document.getElementById(elementId);

    const handleDataStateChange = (event: any) => {
      const newState = event.detail.state;

      setIsOpen(newState === "open");
    };

    if (targetElement) {
      targetElement.addEventListener("dataStateChange", handleDataStateChange);
    }

    return () => {
      if (targetElement) {
        targetElement.removeEventListener(
          "dataStateChange",
          handleDataStateChange
        );
      }
    };
  }, [elementId]);

  return (
    <div className="overflow-hidden absolute top-0 right-0 grid grid-cols-1 grid-rows-grids-2 justify-items-end gap-y-2 p-2 w-fit h-full bg-transparent xl:grid-rows-1 mouse:p-4">
      <div
        id="overlay-layering"
        data-state={isOpen ? "open" : "closed"}
        className="pointer-events-none fixed z-10 top-0 left-0 inset-0 bg-foreground/25 opacity-0 transition-all duration-300 data-[state=open]:pointer-events-auto data-[state=open]:opacity-100 data-[state=closed]:delay-150 xl:hidden"
      />
      <div className="size-[38px] sm:size-[56px] xl:hidden" />
      <div
        ref={buttonRef}
        className="fixed top-2 right-2 z-10 flex items-center p-1.5 size-fit bg-background rounded-lg duration-0 sm:p-2.5 xl:hidden  mouse:top-4 mouse:right-4"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <ItemToolMenu
          icon={isOpen ? IoClose : BiLayer}
          content={
            <p className="hidden text-xs text-foreground sm:text-sm mouse:block">
              {isOpen ? "Closed" : "Layers"}
            </p>
          }
          className="pointer-events-none"
        />
      </div>
      <div
        ref={popoverRef}
        data-state={isOpen ? "open" : "closed"}
        className="flex-shrink-0 relative z-10 grid grid-cols-1 grid-rows-grids-3 w-fit h-full bg-background rounded-lg translate-x-[110%] transition-all duration-300 data-[state=open]:translate-x-0 data-[state=open]:delay-150 xl:translate-x-0 xl:duration-0"
      >
        <div className="p-4 size-fit">
          <ColorPicker type="layering" />
        </div>
        <div className="w-full h-px bg-muted-foreground/50" />
        <div className="relative flex flex-col size-full">
          <div className="absolute z-10 top-1 right-2 mouse:top-2 mouse:right-4">
            <UndoRedoControls />
          </div>
          {Boolean(Object.values(uniqueColors).length <= 10) && (
            <>
              <div className="p-4 w-full h-fit">
                <LayerPalette />
              </div>
              <div className="w-full h-px bg-muted-foreground/50" />
            </>
          )}
          <div className="overflow-hidden flex-shrink p-4 size-full">
            <LayerPath />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layering;
