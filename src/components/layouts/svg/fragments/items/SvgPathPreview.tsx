"use client";

import { useEffect, useState } from "react";

interface SvgPathPreviewProps {
  pathId: string;
  pathColors: { [key: string]: string };
}

const SvgPathPreview = (props: SvgPathPreviewProps) => {
  const [pathD, setPathD] = useState<string>("");
  const [viewbox, setViewbox] = useState<string>("");

  useEffect(() => {
    const svgElement = document.querySelector(`#${props.pathId}`);

    if (svgElement) {
      const d: any = svgElement.getAttribute("d");
      setPathD(d);

      const bbox = (svgElement as SVGSVGElement).getBBox();
      const { x, y, width, height } = bbox;
      setViewbox(`${x} ${y} ${width} ${height}`);
    }
  }, [props.pathId]);

  return (
    <svg className="size-full" viewBox={viewbox}>
      <path
        d={pathD}
        fill={props.pathColors[props.pathId]}
        stroke={props.pathColors[props.pathId] === "#fff" ? "#CCCCCC" : ""}
        strokeWidth={2}
      />
    </svg>
  );
};

export default SvgPathPreview;
