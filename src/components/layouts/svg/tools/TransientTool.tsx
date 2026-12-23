"use client";

import React, { useCallback, useEffect, useState } from "react";

import { IStateSvgEditor } from "@/types/svgEditor";

import { saveCurrentState } from "@/utils/svg/undoRedo";

import { useSvgEditStore } from "@/store/SvgStore";

interface TransientToolProps {
  tool: React.ComponentType<TransientToolChildProps>;
}

export interface TransientToolChildProps {
  localCopyOfCurrentState: IStateSvgEditor | null;
  handleDestruction: () => void;
}
/*
A transient tool is a generic tool that dictates that the children will 
not be storing on undo stack every change on svgStateEdit.

Instead only on destruction of the tool, the state will be saved to undo stack. 

Problem: 
How do we know when the tool is destroyed? - useEffect destructor of the child tool
*/
const TransientTool = ({ tool: Tool }: TransientToolProps) => {
  const stateSvgEdit = useSvgEditStore((state) => state);

  const [hasLocalCopyLoaded, setHasLocalCopyLoaded] = useState<boolean>(false);

  const [localStateSvgEdit, setLocalStateSvgEdit] =
    useState<IStateSvgEditor | null>(null);

  // const [originalContent, setOriginalContent] = useState<any>();

  //check if we need useCallback or overkill
  const saveCurrentStateToUndoStack = useCallback(
    () => saveCurrentState(stateSvgEdit),
    [stateSvgEdit]
  );

  useEffect(() => {
    if (stateSvgEdit.svgContent.length && !hasLocalCopyLoaded) {
      setLocalStateSvgEdit(stateSvgEdit);
      setHasLocalCopyLoaded(true);
    }
  }, [stateSvgEdit, hasLocalCopyLoaded]);

  // useEffect(() => {
  //   const svgElement = document.querySelector("#svgContainer svg");

  //   setOriginalContent(svgElement?.outerHTML);
  // }, []);

  const handleDestructionOfChildren = () => {
    // saveCurrentStateToUndoStack();

    const svgElement = document.querySelector("#svgContainer svg");

    if (!svgElement) return;

    const paths = svgElement.querySelectorAll("path");
    paths.forEach((path) => path.removeAttribute("class"));
    const currentSvgState = svgElement.outerHTML;

    // saveToFile("CurrentStateSvgEdit.txt", currentSvgState);
    // saveToFile("LocalCopyStateSvgEdit.txt", localStateSvgEdit?.svgContent);

    // if (originalContent !== currentSvgState) {
    if (localStateSvgEdit?.svgContent !== currentSvgState) {
      saveCurrentStateToUndoStack();
      return;
    }
  };

  return (
    hasLocalCopyLoaded && (
      <Tool
        localCopyOfCurrentState={localStateSvgEdit}
        handleDestruction={handleDestructionOfChildren}
      />
    )
  );
};

export default TransientTool;
