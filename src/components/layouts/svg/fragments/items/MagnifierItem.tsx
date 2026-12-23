"use client";

import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";

import ItemSvgCanvas from "./ItemSvgCanvas";

import { useSvgEditStore } from "@/store/SvgStore";

const MagnifierItem = () => {
  const { toolActive } = useSvgEditStore((state) => state);

  const magnifierRef = useRef<HTMLDivElement>(null);
  const componentRef = useRef<HTMLDivElement>(null);

  const [showMagnifier, setShowMagnifier] = useState<boolean>(false);

  const updateCursorPosition = useCallback((e: any) => {
    // const svgContainer = document.getElementById("svgContainerComponent");
    const svgContainer = document.getElementById("svg-container-component");

    if (magnifierRef.current && componentRef.current && svgContainer) {
      const svgContainerRect = svgContainer.getBoundingClientRect();
      const magnifierRect = magnifierRef.current.getBoundingClientRect();

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const svgX = svgContainerRect.left;
      const svgY = svgContainerRect.top;
      const svgWidth = svgContainerRect.width;
      const svgHeight = svgContainerRect.height;

      const scale = 2;

      const relX = (mouseX - svgX) / svgWidth;
      const relY = (mouseY - svgY) / svgHeight;

      const left = mouseX - magnifierRect.width / 2;
      const top = mouseY - magnifierRect.height / 2;

      magnifierRef.current.style.left = `${left}px`;
      magnifierRef.current.style.top = `${top}px`;

      componentRef.current.style.width = `${svgContainerRect.width}px`;
      componentRef.current.style.height = `${svgContainerRect.height}px`;

      componentRef.current.style.transformOrigin = `${relX * 100}% ${
        relY * 100
      }%`;
      componentRef.current.style.transform = `scale(${scale}) translate(-${
        relX * 50
      }%, -${relY * 50}%)`;
    }
  }, []);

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
      setShowMagnifier(true);
    };

    const handleMouseLeave = () => {
      setShowMagnifier(false);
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

  if (!showMagnifier) return;

  return createPortal(
    <div
      ref={magnifierRef}
      className="pointer-events-none overflow-clip fixed top-0 left-0 -translate-y-1/2 -translate-x-1/2 hidden size-32 rounded-full mouse:block"
      style={{
        zIndex: 9999,
      }}
    >
      <div
        className="relative z-50 size-full rounded-full"
        style={{
          background: "hsl(210 80% 90% / 0.05)",
          border:
            "2px solid color-mix(in lch, canvasText, color-mix(in lch, canvas, hsl(210 10% 40%)) 60%)",
          inset: "unset",
          boxShadow:
            "0px 4px 16px rgba(17, 17, 26, 0.1), 0px 8px 24px rgba(17, 17, 26, 0.1), 0px 16px 56px rgba(17, 17, 26, 0.1), 0px 4px 16px rgba(17, 17, 26, 0.1) inset, 0px 8px 24px rgba(17, 17, 26, 0.1) inset, 0px 16px 56px rgba(17, 17, 26, 0.1) inset",
        }}
      >
        <svg
          className="size-full opacity-15"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.6758 35.6141C14.5653 30.7128 17.4018 26.2318 21.0231 22.4267C24.6445 18.6216 28.9798 15.5671 33.7816 13.4375"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div
        ref={componentRef}
        id="svg-container-component-magnifier"
        className="absolute top-1/2 left-1/2 size-full"
      >
        <ItemSvgCanvas />
      </div>
    </div>,
    document.body
  );
};

export default MagnifierItem;
