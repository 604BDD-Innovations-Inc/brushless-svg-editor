"use client";

import { useCallback, useEffect } from "react";

import Layering from "./Layering";
import SvgCanvas from "./SvgCanvas";
import NavbarMenu from "./NavbarMenu";
import ToolMenu from "../tools/ToolMenu";

import { EnAspectRatio, EnSystemStyle } from "@/types/styles";

import { fetchSvg } from "@/utils/svg/utils";
import { getColorFrequency } from "@/utils/svg/reduce";

import { useSvgEditStore } from "@/store/SvgStore";

interface SvgEditContainerProps {
  svg: string;
  svgURL: string;
  promptText: string;
  refImageUrl: string;
  refImagePath: string;
  colorPalette: string;
  refImageUsed: boolean;
  hiddenSaveButton?: boolean;
  hiddenExportButton?: boolean;
  style: EnSystemStyle;
  aspectRatio: EnAspectRatio;
  colorMode: "color" | "binary";
  selectedStyle: string | EnSystemStyle;
}

const SvgEditContainer = (props: SvgEditContainerProps) => {
  const {
    setStyle,
    setPathList,
    setColorMode,
    setSvgContent,
    setPathColors,
    setAspectRatio,
    setUniqueColors,
    setSelectedColor,
    originalSVGContent,
    setOriginalSVGContent,
    setCurrentColorPalette,
  } = useSvgEditStore((state) => state);

  const fetchSvgCallback = useCallback(() => {
    if (props.svg !== "") {
      fetchSvg(props.svg, setOriginalSVGContent, false)();
    } else {
      fetchSvg(props.svgURL, setOriginalSVGContent, true)();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.svgURL]);

  useEffect(() => {
    const initProvider = () => {
      setStyle(props.style);
      setAspectRatio(props.aspectRatio);
      setColorMode(props.colorMode);
    };

    initProvider();
    fetchSvgCallback();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchSvgCallback, props.colorMode, props.style, props.aspectRatio]);

  useEffect(() => {
    if (!originalSVGContent) {
      return;
    }

    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(originalSVGContent, "image/svg+xml");
    const paths = svgDoc.querySelectorAll("path");
    const initialColors: { [key: string]: string } = {};
    const pathsArray: string[] = [];

    paths.forEach((path, index) => {
      const color = path.getAttribute("fill") || "#000000";
      const pathId = `path${index}`;
      initialColors[pathId] = color;
      pathsArray.push(pathId);
      path.setAttribute("fill", color);
      path.setAttribute("id", pathId);
    });

    const topUniqueColors = getColorFrequency(Object.values(initialColors));

    setPathColors(initialColors);
    setCurrentColorPalette(initialColors);
    setUniqueColors(Object.keys(topUniqueColors));
    setSelectedColor(Object.keys(topUniqueColors)[0]);
    setPathList(pathsArray);
    setSvgContent(svgDoc.documentElement.outerHTML);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [originalSVGContent]);

  return (
    <div className="relative flex flex-col items-center p-2 size-full bg-[#D3D3D3] mouse:p-4">
      <NavbarMenu
        promptText={props.promptText}
        refImageUrl={props.refImageUrl}
        refImagePath={props.refImagePath}
        colorPalette={props.colorPalette}
        refImageUsed={props.refImageUsed}
        hiddenSaveButton={props.hiddenSaveButton}
        hiddenExportButton={props.hiddenExportButton}
        // style={props.style}
        // aspectRatio={props.aspectRatio}
      />
      <Layering />
      <div className="flex justify-center items-center size-full">
        <SvgCanvas aspectRatio={props.aspectRatio} />
      </div>
      <div className="flex flex-col justify-center items-center gap-y-1 w-full h-fit">
        <ToolMenu />
        <span className="text-xxs text-muted-foreground sm:text-xs mouse:hidden">
          Please switch to a desktop device to get a better experience
        </span>
      </div>
    </div>
  );
};

export default SvgEditContainer;
