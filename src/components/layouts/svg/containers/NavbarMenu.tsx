"use client";

/**
 * SIMPLIFIED from Brushless src/components/layouts/svg/containers/NavbarMenu.tsx.
 *
 * Production has two buttons here:
 *   - Export: a dropdown (PNG, SVG and more) built from the shared ExportDownload component.
 *   - Save: uploads the edited SVG to the signed-in user's library (Supabase + React Query).
 * Save needs a Brushless account and database, so this copy leaves it out. Export keeps
 * the same idea: read the live <svg> from the canvas, turn it into a file, download it.
 * Keyboard shortcuts (ctrl/⌘+E, Esc) and the "unsaved changes" guard are the same as production.
 */
import { useCallback, useEffect, useState } from "react";

import { TbDownload } from "react-icons/tb";
import { BiArrowBack } from "react-icons/bi";

import { EnToolsSvgEditor } from "@/types/svgEditor";

import { getFileFromSVG } from "@/utils/svg/utils";

import { useSvgEditStore } from "@/store/SvgStore";

interface INavbarMenuProps {
  promptText: string;
  refImageUrl: string;
  refImagePath: string;
  colorPalette: string;
  refImageUsed: boolean;
  hiddenSaveButton?: boolean;
  hiddenExportButton?: boolean;
}

const buttonClass =
  "flex justify-center items-center p-1.5 size-[26px] aspect-square bg-transparent rounded transition-all duration-300 hover:bg-foreground/15 sm:p-2 sm:size-[36px] sm:rounded-md";

const NavbarMenu = (props: INavbarMenuProps) => {
  const { undoStack, redoStack, aspectRatio, setToolActive } =
    useSvgEditStore((state) => state);

  const [openExport, setOpenExport] = useState<boolean>(false);

  const handleExport = async (format: "svg" | "png") => {
    // Same source of truth as production: the <svg> currently drawn in the canvas.
    const svgElement = document.querySelector("#svgContainer svg");
    if (!svgElement) return;

    // Remove the hover/selection outline classes so they are not saved into the file.
    const clone = svgElement.cloneNode(true) as SVGSVGElement;
    clone.querySelectorAll("path").forEach((path) => path.removeAttribute("class"));

    const file = await getFileFromSVG(clone.outerHTML, format, false, aspectRatio);
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `brushless-edit.${format}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setOpenExport(false);
  };

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const { key, ctrlKey, metaKey } = event;
      const isCommand = metaKey || ctrlKey;

      if (isCommand && key === "e") {
        event.preventDefault();
        setOpenExport((prev) => !prev);
        setToolActive(EnToolsSvgEditor.CURSOR);
      } else if (key === "Escape") {
        event.preventDefault();
        setOpenExport(false);
        setToolActive(EnToolsSvgEditor.CURSOR);
      }
    },
    [setToolActive],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    // Warn before leaving the page when there are edits (production does this too).
    const guard = (event: BeforeUnloadEvent) => {
      if (undoStack.length > 0 || redoStack.length > 0) event.preventDefault();
    };
    window.addEventListener("beforeunload", guard);
    return () => window.removeEventListener("beforeunload", guard);
  }, [undoStack.length, redoStack.length]);

  if (props.hiddenExportButton) return null;

  return (
    <div className="absolute z-20 top-2 left-2 flex items-center size-fit bg-background rounded-lg xl:top-1/2 xl:-translate-y-1/2 mouse:left-4">
      <div className="relative flex flex-col items-center gap-y-1 p-1.5 size-fit sm:gap-y-2 sm:p-2.5">
        <button
          type="button"
          aria-label="Export"
          title="Export (ctrl/⌘ + E)"
          className={buttonClass}
          onClick={() => setOpenExport((prev) => !prev)}
        >
          <TbDownload className="size-3.5 stroke-foreground sm:size-5" />
        </button>
        <button
          type="button"
          aria-label="Open another file"
          title="Open another file"
          className={buttonClass}
          onClick={() => window.location.reload()}
        >
          <BiArrowBack className="size-3.5 fill-foreground sm:size-5" />
        </button>
        {openExport && (
          <div className="absolute left-full top-0 ml-3 flex flex-col gap-1 p-2 w-36 bg-background border rounded-lg shadow-lg">
            <button
              type="button"
              className="px-3 py-2 text-left text-sm rounded hover:bg-foreground/10"
              onClick={() => handleExport("svg")}
            >
              Download SVG
            </button>
            <button
              type="button"
              className="px-3 py-2 text-left text-sm rounded hover:bg-foreground/10"
              onClick={() => handleExport("png")}
            >
              Download PNG
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavbarMenu;
