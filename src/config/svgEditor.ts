import {
  BiAdjust,
  BiSearchAlt,
  BiSolidColor,
  BiSolidEraser,
  BiSolidCircle,
  BiSolidPointer,
  BiSolidColorFill,
  BiSolidEyedropper,
} from "react-icons/bi";

import { EnToolsSvgEditor } from "@/types/svgEditor";

export const ConfShortcuts = [
  { shortcutName: "Undo", shortcutKeybind: "ctrl+z / ⌘+z" },
  { shortcutName: "Redo", shortcutKeybind: "ctrl+shift+z / ⌘+shift+z" },
  { shortcutName: "Save", shortcutKeybind: "ctrl+s / ⌘+s" },
  { shortcutName: "Export", shortcutKeybind: "ctrl+e / ⌘+e" },
  { shortcutName: "Delete", shortcutKeybind: "delete / backspace" },
  { shortcutName: "Close", shortcutKeybind: "esc" },
];

export const ConfToolSvgDatas = [
  {
    label: "Cursor",
    name: EnToolsSvgEditor.CURSOR,
    shortcut: "V",
    description: "Select different parts of the image to edit or delete them.",
    sourceVideo: "",
    carouselItem: [],
    Icon: BiSolidPointer,
    IconCursor: BiSolidPointer,
  },
  {
    label: "Eraser tool",
    name: EnToolsSvgEditor.ERASER,
    shortcut: "E",
    description: "Erase multiple paths from the image.",
    sourceVideo: "/videos/tutorial/Eraser Tool.mp4",
    carouselItem: [],
    Icon: BiSolidEraser,
    IconCursor: BiSolidCircle,
  },
  {
    label: "Eyedropper tool",
    name: EnToolsSvgEditor.EYE_DROPPER,
    shortcut: "I",
    description: "Select a color from the image and use it anywhere.",
    sourceVideo: "/videos/tutorial/ColorPicker.mp4",
    carouselItem: [],
    Icon: BiSolidEyedropper,
    IconCursor: BiSolidEyedropper,
  },
  {
    label: "Fillbucket tool",
    name: EnToolsSvgEditor.FILL_BUCKET,
    shortcut: "K",
    description: "Fills colors in the image.",
    sourceVideo: "/videos/tutorial/BucketFill.mp4",
    carouselItem: [],
    Icon: BiSolidColorFill,
    IconCursor: BiSolidColorFill,
  },
  {
    label: "Magnifier Toggle",
    name: EnToolsSvgEditor.MAGNIFIER,
    shortcut: "M",
    description:
      "Zoom in to see smaller paths and use this together with other tools.",
    sourceVideo: "/videos/tutorial/Magnifier.mp4",
    carouselItem: [],
    Icon: BiSearchAlt,
    IconCursor: BiSearchAlt,
  },
  {
    label: "Reduce color tool",
    name: EnToolsSvgEditor.REDUCE,
    shortcut: "R",
    description:
      "Reduce colors in the image to a limited palette. Then pick a color from Layer Colors, and edit all such paths together.",
    sourceVideo: "/videos/tutorial/ReduceColor.mp4",
    carouselItem: [],
    Icon: BiSolidColor,
    IconCursor: BiSolidColor,
  },
  {
    label: "Black and White Tool",
    name: EnToolsSvgEditor.BNW,
    shortcut: "",
    description: "Converts to binary colored black and white image.",
    sourceVideo: "",
    carouselItem: [
      "/images/tutorial/bnw-1.webp",
      "/images/tutorial/bnw-2.webp",
    ],
    Icon: BiAdjust,
    IconCursor: BiAdjust,
  },
];

export const ConfToolsCompatibleWithMagnifier = [
  EnToolsSvgEditor.ERASER,
  EnToolsSvgEditor.EYE_DROPPER,
  EnToolsSvgEditor.FILL_BUCKET,
];

export const ConfExceptReplaceColor = [
  "#ffffff",
  "#fffffd",
  "#000000",
  "#0a0a0a",
  "white",
  "black",
];
