"use client";

import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";

import { IconType } from "react-icons";

import { cn } from "@/lib/utils";

import { ConfToolsCompatibleWithMagnifier } from "@/config/svgEditor";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { useSvgEditStore } from "@/store/SvgStore";

interface CustomCursorSvgEditorProps {
  Icon: IconType;
}

const CustomCursorSvgEditor = (props: CustomCursorSvgEditorProps) => {
  const { toolActive } = useSvgEditStore((state) => state);

  const cursorRef = useRef<HTMLDivElement>(null);

  const [showCursor, setShowCursor] = useState<boolean>(false);

  const updateCursorPosition = useCallback(
    (e: any) => {
      if (cursorRef.current) {
        const cursorX = e.clientX;
        const cursorY = e.clientY;
        let left = cursorX;
        let top = cursorY;

        switch (toolActive) {
          case EnToolsSvgEditor.FILL_BUCKET:
            left += -5;
            top += -3;
            break;
          case EnToolsSvgEditor.EYE_DROPPER:
            left += 5;
            top += -5;
            break;
        }

        cursorRef.current.style.left = `${left}px`;
        cursorRef.current.style.top = `${top}px`;
      }
    },
    [toolActive]
  );

  useEffect(() => {
    window.addEventListener("mousemove", updateCursorPosition);

    return () => {
      window.removeEventListener("mousemove", updateCursorPosition);
    };
  }, [updateCursorPosition]);

  useEffect(() => {
    // const svgContainer = document.getElementById("svgContainerComponent");
    const svgContainer = document.getElementById("svg-container-component");

    if (!svgContainer) return;

    const handleMouseEnter = () => {
      if (!ConfToolsCompatibleWithMagnifier.includes(toolActive)) return;

      setShowCursor(true);
    };

    const handleMouseLeave = () => {
      setShowCursor(false);
    };

    if (svgContainer) {
      svgContainer.addEventListener("mouseenter", handleMouseEnter);
      svgContainer.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (svgContainer) {
        svgContainer.removeEventListener("mouseenter", handleMouseEnter);
        svgContainer.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [toolActive]);

  if (!showCursor) return;

  return createPortal(
    <div
      ref={cursorRef}
      className="pointer-events-none fixed -translate-y-1/2 -translate-x-1/2 hidden size-fit xl:block"
      style={{
        zIndex: 9999,
      }}
    >
      <props.Icon
        className={cn(
          "stroke-white",
          toolActive === EnToolsSvgEditor.ERASER ? "size-4" : "size-5"
        )}
        style={{
          strokeWidth: "0.5px",
        }}
      />
    </div>,
    document.body
  );
};

export default CustomCursorSvgEditor;
