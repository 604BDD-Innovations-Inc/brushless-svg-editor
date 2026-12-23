import { EnAspectRatio, EnSystemStyle } from "@/types/styles";

export enum EnToolsSvgEditor {
  CURSOR = "cursor",
  ERASER = "eraser",
  EYE_DROPPER = "eyedropper",
  FILL_BUCKET = "fillbucket",
  MAGNIFIER = "magnifier",
  REDUCE = "reduce",
  BNW = "bnw",
}

export interface IUndoRedoSvgEditor {
  svgContent: string;
  pathList: string[];
  selectedColor: string;
  uniqueColors: string[];
  selectedPathIds: string[];
  pathColors: { [key: string]: string };
  currentColorPalette: { [key: string]: string };
}

export interface IStateSvgEditGetter {
  style: EnSystemStyle | null;
  aspectRatio: EnAspectRatio;
  colorMode: "color" | "binary";
  pathList: string[];
  originalSVGContent: string;
  svgContent: string;
  toolActive: EnToolsSvgEditor;
  selectedColor: string;
  selectedPathIds: string[];
  uniqueColors: string[];
  pathColors: { [key: string]: string };
  currentColorPalette: { [key: string]: string };
  originalColors: { [key: string]: string };
  userColors: { [key: string]: string };
  undoStack: IUndoRedoSvgEditor[];
  redoStack: IUndoRedoSvgEditor[];
}

export interface ISvgEditorData {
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

export interface IStateSvgEditSetter {
  setStyle: (style: EnSystemStyle | null) => void;
  setAspectRatio: (aspectRatio: EnAspectRatio) => void;
  setColorMode: (colorMode: "color" | "binary") => void;
  setPathList: (pathList: string[]) => void;
  setOriginalSVGContent: (originalSVGContent: string) => void;
  setSvgContent: (svgContent: string) => void;
  setToolActive: (toolActive: EnToolsSvgEditor) => void;
  setSelectedColor: (selectedColor: string) => void;
  setSelectedPathIds: (selectedPathIds: string[]) => void;
  setUniqueColors: (uniqueColors: string[]) => void;
  setPathColors: (pathColors: { [key: string]: string }) => void;
  setCurrentColorPalette: (currentColorPalette: {
    [key: string]: string;
  }) => void;
  setOriginalColors: (originalColors: { [key: string]: string }) => void;
  setUserColors: (userColors: { [key: string]: string }) => void;
  setUndoStack: (undoStack: IUndoRedoSvgEditor[]) => void;
  setRedoStack: (redoStack: IUndoRedoSvgEditor[]) => void;
  resetState: () => void;
}

export interface IStateSvgEditor
  extends IStateSvgEditGetter,
    IStateSvgEditSetter {}

export interface ISvgElement {
  tag: string;
  props: Record<string, any>;
  children?: ISvgElement[];
}
