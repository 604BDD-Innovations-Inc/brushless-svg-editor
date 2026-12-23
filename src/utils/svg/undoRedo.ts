import { toast } from "sonner";

import { IStateSvgEditor } from "@/types/svgEditor";

export const saveToFile = (filename: any, content: any) => {
  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const saveCurrentState = (state: IStateSvgEditor) => {
  const {
    pathList,
    undoStack,
    pathColors,
    uniqueColors,
    selectedColor,
    selectedPathIds,
    currentColorPalette,
    setUndoStack,
    setRedoStack,
  } = state;

  if (undoStack.length === 20) {
    const newUndoStack = undoStack.slice(1);
    setUndoStack(newUndoStack);
  }

  const svgElement = document.querySelector("#svgContainer svg");

  if (svgElement) {
    const currentState = {
      selectedColor: selectedColor,
      svgContent: svgElement.outerHTML,
      pathList: [...pathList],
      uniqueColors: [...uniqueColors],
      selectedPathIds: [...selectedPathIds],
      pathColors: { ...pathColors },
      currentColorPalette: { ...currentColorPalette },
    };

    const newUndoStack = [...undoStack, currentState];
    setUndoStack(newUndoStack);
    setRedoStack([]);
  }
};

export const handleUndo = (state: IStateSvgEditor) => {
  const {
    pathList,
    undoStack,
    redoStack,
    svgContent,
    pathColors,
    uniqueColors,
    selectedColor,
    selectedPathIds,
    currentColorPalette,
    setPathList,
    setRedoStack,
    setUndoStack,
    setSvgContent,
    setPathColors,
    setUniqueColors,
    setSelectedColor,
    setSelectedPathIds,
    setCurrentColorPalette,
  } = state;

  if (undoStack.length > 0) {
    const currentState = {
      svgContent: svgContent,
      selectedColor: selectedColor,
      pathList: [...pathList],
      uniqueColors: [...uniqueColors],
      selectedPathIds: [...selectedPathIds],
      pathColors: { ...pathColors },
      currentColorPalette: { ...currentColorPalette },
    };
    const newRedoStack = [...redoStack, currentState];
    setRedoStack(newRedoStack);

    const previousState = undoStack[undoStack.length - 1];

    setPathList(previousState.pathList);
    setSvgContent(previousState.svgContent);
    setPathColors(previousState.pathColors);
    setUniqueColors(previousState.uniqueColors);
    setCurrentColorPalette(previousState.currentColorPalette);
    const newUndoStack = undoStack.slice(0, -1);
    setUndoStack(newUndoStack);

    setTimeout(() => {
      setSelectedColor(previousState.selectedColor);
      setSelectedPathIds(previousState.selectedPathIds);
    }, 100);
  } else {
    toast.warning("No more actions to undo");
  }
};

export const handleRedo = (state: IStateSvgEditor) => {
  const {
    pathList,
    undoStack,
    redoStack,
    svgContent,
    pathColors,
    setUndoStack,
    uniqueColors,
    selectedColor,
    selectedPathIds,
    currentColorPalette,
    setPathList,
    setRedoStack,
    setSvgContent,
    setPathColors,
    setUniqueColors,
    setSelectedColor,
    setSelectedPathIds,
    setCurrentColorPalette,
  } = state;

  if (redoStack.length > 0) {
    const currentState = {
      svgContent: svgContent,
      selectedColor: selectedColor,
      pathList: [...pathList],
      uniqueColors: [...uniqueColors],
      selectedPathIds: [...selectedPathIds],
      pathColors: { ...pathColors },
      currentColorPalette: { ...currentColorPalette },
    };
    const newUndoStack = [...undoStack, currentState];
    setUndoStack(newUndoStack);

    const nextState = redoStack[redoStack.length - 1];

    setPathList(nextState.pathList);
    setSvgContent(nextState.svgContent);
    setPathColors(nextState.pathColors);
    setUniqueColors(nextState.uniqueColors);
    setCurrentColorPalette(nextState.currentColorPalette);
    const newRedoStack = redoStack.slice(0, -1);
    setRedoStack(newRedoStack);

    setTimeout(() => {
      setSelectedPathIds(nextState.selectedPathIds);
      setSelectedColor(nextState.selectedColor);
    }, 100);
  } else {
    toast.warning("No more actions to redo");
  }
};
