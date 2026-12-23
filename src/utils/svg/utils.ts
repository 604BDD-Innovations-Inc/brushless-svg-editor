import { errors } from "@/config/errors";
import { ConfExceptReplaceColor } from "@/config/svgEditor";

import { EnAspectRatio } from "@/types/styles";
import {
  ISvgElement,
  IStateSvgEditor,
  EnToolsSvgEditor,
} from "@/types/svgEditor";

const svgStringtoElement = (svgString: string) => {
  const parser = new DOMParser();
  const svgElement = parser.parseFromString(svgString, "image/svg+xml");

  return svgElement.documentElement;
};

export const fetchSvg =
  (
    svgContentOrURL: string,
    setOriginalSVGContent: (originalSVGContent: string) => void,
    isURL: boolean
  ) =>
  async () => {
    try {
      let svgText;

      if (isURL) {
        const response = await fetch(svgContentOrURL);
        svgText = await response.text();
      } else {
        svgText = svgContentOrURL;
      }
      setOriginalSVGContent(svgText);
    } catch (error) {
      console.error("Error fetching SVG:", error);
    }
  };

export const updateUniqueColors = (pathColors: { [key: string]: string }) => {
  const colorsInUse = new Set(Object.values(pathColors));
  const uniqueColorsArray = Array.from(colorsInUse);
  const colorsMap = uniqueColorsArray.reduce((acc, color) => {
    acc[color] = (acc[color] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });
  const sortedUniqueColors = Object.keys(colorsMap).sort(
    (a, b) => colorsMap[b] - colorsMap[a]
  );

  // return sortedUniqueColors.slice(0, 5);
  return sortedUniqueColors;
};

export const getFileFromSVG = async (
  svgContent: string,
  format: string,
  populateBG = false,
  aspectRatio = EnAspectRatio.SQUARE
) => {
  const currentTimestamp = Math.floor(Date.now());
  const timestampStr = currentTimestamp.toString();
  const fileName = `${timestampStr}.${format}`;

  if (!svgContent) {
    throw new Error("SVG content is empty.");
  }

  if (format === "svg") {
    const svgBlob = new Blob([svgContent], {
      type: "image/svg+xml;charset=utf-8",
    });

    return new File([svgBlob], fileName, {
      type: svgBlob.type,
      lastModified: currentTimestamp,
    });
  }

  if (format === "png") {
    try {
      const file = await getPNGFileFromSVG(
        svgContent,
        fileName,
        populateBG,
        aspectRatio
      );

      return file;
    } catch (error) {
      console.error("Error converting SVG to PNG:", error);
      throw error; // biar caller tahu gagal
    }
  }

  throw new Error(`Unsupported format: ${format}`);

  // if (svgContent) {
  //   if (format === "svg") {
  //     const svgBlob = new Blob([svgContent], {
  //       type: "image/svg+xml;charset=utf-8",
  //     });

  //     const generatedFile = new File([svgBlob], fileName, {
  //       type: svgBlob.type,
  //       lastModified: Date.now(),
  //     });
  //     return generatedFile;
  //   } else if (format === "png") {
  //     const file = await getPNGFileFromSVG(
  //       svgContent,
  //       fileName,
  //       populateBG,
  //       aspectRatio
  //     );
  //     console.log(file);

  //     return file;
  //   }
  // }
};

export const getPNGFileFromSVG = async (
  svgContent: string,
  fileName: string,
  populateBG = false,
  aspectRatio = EnAspectRatio.SQUARE
): Promise<File> => {
  return new Promise((resolve, reject) => {
    if (!svgContent) return reject(errors.SVG_NOT_FOUND);

    const svgElement = svgStringtoElement(svgContent);

    // const width = parseInt(svgElement.getAttribute("width") || aspectRatio === AspectRatio.LANDSCAPE ? "1920" : "1080", 10);
    // const height = parseInt(svgElement.getAttribute("height") || aspectRatio === AspectRatio.PORTRAIT ? "1920" : "1080", 10);

    let width: number = 0;
    let height: number = 0;

    if (svgElement) {
      const widthAttr = svgElement.getAttribute("width");
      const heightAttr = svgElement.getAttribute("height");

      if (widthAttr && heightAttr) {
        width = parseInt(widthAttr, 10);
        height = parseInt(heightAttr, 10);
      } else {
        const viewBoxAttr = svgElement.getAttribute("viewBox");
        if (viewBoxAttr) {
          const parts = viewBoxAttr.split(/\s+/).map(Number);
          if (parts.length === 4) {
            const [x, y, viewBoxWidth, viewBoxHeight] = parts;
            width =
              viewBoxWidth ||
              (aspectRatio === EnAspectRatio.LANDSCAPE ? 1920 : 1080);
            height =
              viewBoxHeight ||
              (aspectRatio === EnAspectRatio.LANDSCAPE ? 1080 : 1920);
          } else {
            width = aspectRatio === EnAspectRatio.LANDSCAPE ? 1920 : 1080;
            height = aspectRatio === EnAspectRatio.LANDSCAPE ? 1080 : 1920;
          }
        } else {
          width = aspectRatio === EnAspectRatio.LANDSCAPE ? 1920 : 1080;
          height = aspectRatio === EnAspectRatio.LANDSCAPE ? 1080 : 1920;
        }
      }
    }
    // if (svgElement) {
    //   const widthAttr = svgElement.getAttribute("width");

    //   if (widthAttr) {
    //     width = parseInt(widthAttr, 10);
    //   } else {
    //     const viewBoxAttr = svgElement.getAttribute("viewBox");
    //     if (viewBoxAttr) {
    //       const [x, y, viewBoxWidth, viewBoxHeight] = viewBoxAttr
    //         .split(" ")
    //         .map(Number);

    //       width =
    //         viewBoxWidth ||
    //         (aspectRatio === AspectRatio.LANDSCAPE ? 1920 : 1080);
    //       height =
    //         viewBoxHeight ||
    //         (aspectRatio === AspectRatio.LANDSCAPE ? 1080 : 1920);
    //     } else {
    //       width = aspectRatio === AspectRatio.LANDSCAPE ? 1920 : 1080;
    //       height = aspectRatio === AspectRatio.LANDSCAPE ? 1080 : 1920;
    //     }
    //   }
    // }

    const svgString = new XMLSerializer().serializeToString(svgElement);

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    const DOMURL = self.URL || self.webkitURL || self;
    const img = new Image();
    const svgBlob = new Blob([svgString], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = DOMURL.createObjectURL(svgBlob);

    if (!ctx) return reject(errors.CONTEXT_GENERATION);

    img.onload = () => {
      //condition to B and W only
      if (populateBG) {
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, width, height);
      }

      ctx.drawImage(img, 0, 0, width, height);
      DOMURL.revokeObjectURL(url);

      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], fileName, { type: "image/png" });
          resolve(file); // Resolve the promise with the file
        } else {
          reject(errors.BLOB_ERROR);
        }
      }, "image/png");
    };

    img.onerror = () => {
      DOMURL.revokeObjectURL(url);
      reject(errors.DRAWING_ERROR);
    };

    img.src = url;
  });
};

export const handleMouseEnter = (event: any) => {
  event.target.classList.add("stroke-hover");

  const pathIdTarget = event.target.getAttribute("id");
  const svgElement = document.querySelector(
    "#svg-container-component-magnifier svg"
  );

  if (svgElement) {
    const paths = svgElement.querySelectorAll("path");

    paths.forEach((path: SVGPathElement) => {
      const pathId = path.getAttribute("id");

      if (pathIdTarget === pathId) {
        path.classList.add("stroke-hover");
      } else {
        path.classList.remove("stroke-hover");
      }
    });
  }
};

export const handleMouseLeave = (event: any) => {
  event.target.classList.remove("stroke-hover");
};

export const handleDeletePath = (
  e: any,
  state: IStateSvgEditor,
  pathId?: string | any
) => {
  pathId = !pathId ? (e.target as SVGElement).getAttribute("id") : pathId;

  const {
    pathList,
    toolActive,
    pathColors,
    currentColorPalette,
    setPathList,
    setPathColors,
    setSvgContent,
    setUniqueColors,
    setSelectedColor,
    setSelectedPathIds,
    setCurrentColorPalette,
  } = state;
  const svgElement = document.querySelector("#svgContainer svg") as any;

  if (svgElement) {
    const pathElement = svgElement.querySelector(`#${pathId}`);

    if (pathElement) {
      pathElement.remove();

      if (toolActive !== EnToolsSvgEditor.ERASER) {
        setTimeout(() => {
          const indexPathId = pathList.indexOf(pathId);

          if (pathList.length - 1 === indexPathId) {
            setSelectedPathIds([pathList[pathList.length - 2]]);
            setSelectedColor(pathColors[pathList[pathList.length - 2]]);
          } else {
            setSelectedPathIds([pathList[indexPathId + 1]]);
            setSelectedColor(pathColors[pathList[indexPathId + 1]]);
          }
        }, 100);
      }

      const newPathColors = { ...pathColors };
      delete newPathColors[pathId];

      setPathColors(newPathColors);

      const newCurrentColorPalette = { ...currentColorPalette };
      delete newCurrentColorPalette[pathId];

      setCurrentColorPalette(newCurrentColorPalette);

      const newPathList = pathList.filter((path) => path !== pathId);

      setPathList(newPathList);

      setSvgContent(svgElement.outerHTML);

      const remainingColors = Object.values(pathColors).filter(
        (_, key) => key !== pathId
      );
      setUniqueColors(Array.from(new Set(remainingColors)));
    }
  }
};

export const normalizeSvgInlineStyles = (svgString: string): string => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, "image/svg+xml");

  const elements = doc.querySelectorAll("*");

  elements.forEach((el) => {
    const styleAttr = el.getAttribute("style");
    if (!styleAttr) return;

    const styleMap = Object.fromEntries(
      styleAttr
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => s.split(":").map((x) => x.trim()))
    );

    // Change fill and stroke to attributes
    ["fill", "stroke"].forEach((key) => {
      const color = styleMap[key];
      if (color && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color)) {
        el.setAttribute(key, color);
        delete styleMap[key];
      }
    });

    // Update style attribute if there is any remaining
    const newStyle = Object.entries(styleMap)
      .map(([k, v]) => `${k}:${v}`)
      .join(";");

    if (newStyle.length > 0) {
      el.setAttribute("style", newStyle);
    } else {
      el.removeAttribute("style");
    }
  });

  // Serialize back to string
  const serializer = new XMLSerializer();
  const updatedSvgString = serializer.serializeToString(doc.documentElement);

  return `<?xml version="1.0" encoding="UTF-8"?>\n${updatedSvgString}`;
};

export const extractSvgColors = (svgString: string): string[] => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, "image/svg+xml");

  const elements = doc.querySelectorAll("*");
  const colorSet = new Set<string>();

  elements.forEach((el) => {
    // 🌟 STEP 1: Extract inline fill/stroke
    const fill = el.getAttribute("fill");
    const stroke = el.getAttribute("stroke");

    [fill, stroke].forEach((color) => {
      if (
        color &&
        /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color) &&
        !ConfExceptReplaceColor.includes(color.toLowerCase())
      ) {
        colorSet.add(color.toLowerCase());
      }
    });

    // 🌟 STEP 2: Extract from style attribute
    const styleAttr = el.getAttribute("style");
    if (styleAttr) {
      const styleMap = Object.fromEntries(
        styleAttr
          .split(";")
          .map((s) => s.trim())
          .filter(Boolean)
          .map((s) => s.split(":").map((x) => x.trim()))
      );

      ["fill", "stroke"].forEach((key) => {
        const color = styleMap[key];
        if (
          color &&
          /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color) &&
          !ConfExceptReplaceColor.includes(color.toLowerCase())
        ) {
          colorSet.add(color.toLowerCase());
          // BONUS: Ubah style menjadi attribute langsung (opsional dan powerful)
          el.setAttribute(key, color);
          delete styleMap[key];
        }
      });

      // 💡 Clean up: set ulang style yang sudah dibuang fill/stroke-nya
      const newStyle = Object.entries(styleMap)
        .map(([k, v]) => `${k}:${v}`)
        .join(";");
      if (newStyle.length > 0) {
        el.setAttribute("style", newStyle);
      } else {
        el.removeAttribute("style");
      }
    }
  });

  return Array.from(colorSet);
};

export const cleanSvgString = (svgString: string): string => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, "image/svg+xml");
  const svg = doc.querySelector("svg");

  if (!svg) return svgString;

  // Add viewBox if it doesn't exist
  if (!svg.getAttribute("viewBox")) {
    const width = svg.getAttribute("width");
    const height = svg.getAttribute("height");

    if (width && height) {
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    }
  }

  // Remove width and height attributes
  svg.removeAttribute("width");
  svg.removeAttribute("height");

  // Add className size-full
  svg.setAttribute("class", "size-full");

  return svg.outerHTML;
};

export const parseSvgToElements = (
  svgText: string
): {
  elements: ISvgElement[];
  viewBox: string;
} => {
  const parser = new DOMParser();
  const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
  const svgRoot = svgDoc.documentElement;

  const width = svgRoot.getAttribute("width") || "1024";
  const height = svgRoot.getAttribute("height") || "1024";

  const viewBox = svgRoot.getAttribute("viewBox") || `0 0 ${width} ${height}`;

  const convertNode = (node: Element): ISvgElement => {
    const tag = node.tagName;
    const props: Record<string, any> = {};

    // Convert all attributes
    for (const attr of Array.from(node.attributes)) {
      if (attr.name === "style") {
        attr.value.split(";").forEach((pair) => {
          const [key, value] = pair.split(":");
          if (key && value) {
            const attrName = key.trim();
            const attrValue = value.trim();
            if (
              attrName === "fill" ||
              attrName === "stroke" ||
              attrName === "fill-opacity" ||
              attrName === "stroke-opacity" ||
              attrName === "fill-rule" ||
              attrName === "stroke-width"
            ) {
              props[attrName] = attrValue;
            }
          }
        });
      } else if (attr.name !== "width" && attr.name !== "height") {
        props[attr.name] = attr.value;
      }
    }

    // Convert children recursively
    const children: ISvgElement[] = [];
    for (const child of Array.from(node.children)) {
      children.push(convertNode(child));
    }

    return {
      tag,
      props,
      ...(children.length > 0 ? { children } : {}),
    };
  };

  // const convertNode = (node: Element): SvgElement => {
  //   const tag = node.tagName;
  //   const props: Record<string, any> = {};

  //   for (const attr of Array.from(node.attributes)) {
  //     if (attr.name === "style") {
  //       const styleObj: Record<string, string> = {};
  //       attr.value.split(";").forEach((pair) => {
  //         const [key, value] = pair.split(":");
  //         if (key && value) {
  //           styleObj[key.trim()] = value.trim();
  //         }
  //       });
  //       props["style"] = styleObj;
  //     } else if (attr.name !== "width" && attr.name !== "height") {
  //       props[attr.name] = attr.value;
  //     }
  //   }

  //   return {
  //     tag,
  //     props,
  //   };
  // };

  const elements: ISvgElement[] = [];
  for (const child of Array.from(svgRoot.children)) {
    elements.push(convertNode(child as Element));
  }

  return { elements, viewBox };
};

// export const extractSvgColors = (svgString: string): string[] => {
//   const parser = new DOMParser();
//   const doc = parser.parseFromString(svgString, "image/svg+xml");

//   const elements = doc.querySelectorAll("*");
//   const colorSet = new Set<string>();

//   elements.forEach((el) => {
//     const fill = el.getAttribute("fill");
//     const stroke = el.getAttribute("stroke");

//     [fill, stroke].forEach((color) => {
//       if (
//         color &&
//         /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color) &&
//         !exceptReplaceColor.includes(color.toLowerCase())
//         // && color.toLowerCase() !== "#ffffff"
//         // && color.toLowerCase() !== "#000000"
//       ) {
//         colorSet.add(color.toLowerCase());
//       }
//     });
//   });

//   return Array.from(colorSet);
// };
