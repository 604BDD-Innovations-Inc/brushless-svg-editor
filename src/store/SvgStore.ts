import { create } from "zustand";

import { EnAspectRatio, EnSystemStyle } from "@/types/styles";
import {
  IStateSvgEditor,
  EnToolsSvgEditor,
  IUndoRedoSvgEditor,
} from "@/types/svgEditor";

export const useSvgEditStore = create<IStateSvgEditor>((set) => ({
  style: null,
  setStyle: (style: EnSystemStyle | null) => set({ style }),

  aspectRatio: EnAspectRatio.SQUARE,
  setAspectRatio: (aspectRatio: EnAspectRatio) => set({ aspectRatio }),

  colorMode: "binary",
  setColorMode: (colorMode: "color" | "binary") => set({ colorMode }),

  pathList: [],
  setPathList: (pathList: string[]) => set({ pathList }),

  svgContent: "",
  setSvgContent: (svgContent: string) => set({ svgContent }),

  originalSVGContent: "",
  setOriginalSVGContent: (originalSVGContent: string) =>
    set({ originalSVGContent }),

  toolActive: EnToolsSvgEditor.CURSOR,
  setToolActive: (toolActive: EnToolsSvgEditor) => set({ toolActive }),

  uniqueColors: [],
  setUniqueColors: (uniqueColors: string[]) => set({ uniqueColors }),

  selectedColor: "#040404",
  setSelectedColor: (selectedColor: string) => set({ selectedColor }),

  selectedPathIds: [],
  setSelectedPathIds: (selectedPathIds: string[]) =>
    set({ selectedPathIds: selectedPathIds }),

  currentColorPalette: {},
  setCurrentColorPalette: (currentColorPalette: { [key: string]: string }) =>
    set({ currentColorPalette }),

  pathColors: {},
  setPathColors: (pathColors: { [key: string]: string }) => set({ pathColors }),

  originalColors: {},
  setOriginalColors: (originalColors: { [key: string]: string }) =>
    set({ originalColors }),

  userColors: {},
  setUserColors: (userColors: { [key: string]: string }) => set({ userColors }),

  undoStack: [],
  setUndoStack: (undoStack: IUndoRedoSvgEditor[]) => set({ undoStack }),

  redoStack: [],
  setRedoStack: (redoStack: IUndoRedoSvgEditor[]) => set({ redoStack }),

  resetState: () =>
    set({
      style: null,
      // aspectRatio: AspectRatio.SQUARE,
      colorMode: "binary",
      pathList: [],
      svgContent: "",
      originalSVGContent: "",
      toolActive: EnToolsSvgEditor.CURSOR,
      uniqueColors: [],
      selectedColor: "#040404",
      selectedPathIds: [],
      currentColorPalette: {},
      pathColors: {},
      originalColors: {},
      userColors: {},
      undoStack: [],
      redoStack: [],
    }),
}));
