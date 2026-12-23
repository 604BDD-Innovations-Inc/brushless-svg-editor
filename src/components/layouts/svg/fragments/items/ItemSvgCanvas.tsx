"use client";

import { usePathname } from "next/navigation";
import { memo, useEffect, useRef, useState } from "react";

import { ConfToolsCompatibleWithMagnifier } from "@/config/svgEditor";

import { EnAspectRatio } from "@/types/styles";

import { cn } from "@/lib/utils";
import { calculateAspectRatio } from "@/utils/common/specify";

import { useSvgEditStore } from "@/store/SvgStore";

import "react-color-palette/css";

const ItemSvgCanvas = memo(() => {
  const pathname = usePathname();

  const {
    pathList,
    toolActive,
    svgContent,
    pathColors,
    aspectRatio,
    selectedPathIds,
    setSvgContent,
  } = useSvgEditStore((state) => state);

  const svgContainerRef = useRef<HTMLDivElement>(null);

  const [orientation, setOrientation] = useState<string>("size-full");

  useEffect(() => {
    const svgElement = svgContainerRef.current;

    if (!svgElement) return;

    svgElement.innerHTML = svgContent;

    const svg = svgElement.querySelector("svg");

    if (!svg) return;

    // Check viewBox first
    const viewBox = svg.getAttribute("viewBox");
    let width: number | null = null;
    let height: number | null = null;

    if (viewBox) {
      // Parse viewBox: "minX minY width height"
      const parts = viewBox.split(/\s+/).map(Number);
      if (parts.length === 4) {
        width = parts[2]; // viewBox width
        height = parts[3]; // viewBox height
      }
    } else {
      // Fallback to width/height attributes
      const widthAttr = svg.getAttribute("width");
      const heightAttr = svg.getAttribute("height");
      width = widthAttr ? parseInt(widthAttr, 10) : null;
      height = heightAttr ? parseInt(heightAttr, 10) : null;

      // Set viewBox from width/height if both exist
      if (width && height) {
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      }
    }

    // Calculate orientation from dimensions
    if (width && height) {
      const aspectClass = calculateAspectRatio(
        width.toString(),
        height.toString(),
      );

      setOrientation(
        width === height
          ? "size-full aspect-square"
          : width > height
            ? `w-full h-fit ${aspectClass}`
            : `w-fit h-full ${aspectClass}`,
      );
    } else if (
      pathname !== "/svg-edit" &&
      aspectRatio !== EnAspectRatio.SQUARE
    ) {
      // Fallback for non-square aspect ratios
      const fallbackWidth =
        aspectRatio === EnAspectRatio.LANDSCAPE ? 1920 : 1080;
      const fallbackHeight =
        aspectRatio === EnAspectRatio.PORTRAIT ? 1920 : 1080;

      if (!svg.hasAttribute("viewBox")) {
        svg.setAttribute("viewBox", `0 0 ${fallbackWidth} ${fallbackHeight}`);
      }

      const aspectClass = calculateAspectRatio(
        fallbackWidth.toString(),
        fallbackHeight.toString(),
      );

      setOrientation(
        fallbackWidth === fallbackHeight
          ? "size-full aspect-square"
          : fallbackWidth > fallbackHeight
            ? `w-full h-fit ${aspectClass}`
            : `w-fit h-full ${aspectClass}`,
      );
    }

    svg.classList.add("w-full", "h-full", "object-contain");

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [svgContent]);

  useEffect(() => {
    const svgContainerRefElement = svgContainerRef.current;
    const svgElement = svgContainerRefElement?.querySelector("svg");

    if (svgElement) {
      const paths = svgElement.querySelectorAll("path");
      paths.forEach((path: SVGPathElement) => {
        const pathId = path.getAttribute("id");
        if (pathColors[pathId!]) {
          path.setAttribute("fill", pathColors[pathId!]);
        }
        path.removeAttribute("class");
      });

      setSvgContent(svgElement.outerHTML);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathColors]);

  useEffect(() => {
    pathList.forEach((pathId) => {
      const pathElement = document.querySelector(`#${pathId}`);
      if (!pathElement) return;
      if (selectedPathIds.includes(pathId)) {
        pathElement.classList.add("stroke-active");
      } else {
        pathElement.classList.remove("stroke-active");
      }
    });
  }, [pathList, selectedPathIds]);

  return (
    <div
      ref={svgContainerRef}
      id="svg-container-component"
      className={cn(
        "overflow-clip flex justify-center items-center bg-transparent-assets border border-gray-400 rounded-sm",
        orientation,
        !ConfToolsCompatibleWithMagnifier.includes(toolActive)
          ? "cursor-default"
          : "cursor-none",
      )}
    />
  );
});

ItemSvgCanvas.displayName = "ItemSvgCanvas";

export default ItemSvgCanvas;
