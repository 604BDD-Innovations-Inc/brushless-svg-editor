"use client";

/**
 * The intake screen. NEW in this copy.
 *
 * In Brushless the editor is fed in one of three ways:
 *   - the free /svg-edit page (an SVG opens as-is; a PNG/JPG is traced by Recraft on the server),
 *   - "Edit" on a generated image,
 *   - "Edit as SVG" in the user's history.
 * All three open /svg-editor/[timestamp]?svgURL=blob:... in a NEW TAB, and that page reads
 * the query string and mounts <SvgEditContainer>. Here the same props are passed directly,
 * in the same tab, so there is no pop-up and no query string to build.
 */
import dynamic from "next/dynamic";
import { useState } from "react";

import { toast } from "sonner";

import { EnApiResponseStatus } from "@/types/api";
import { EnAspectRatio, EnSystemStyle } from "@/types/styles";

import { convertToSVGWithFallback } from "@/utils/conversion/image";

// Same as production: the editor uses DOMParser and document, so it must not render on the server.
const SvgEditContainer = dynamic(
  () => import("@/components/layouts/svg/containers/SvgEditContainer"),
  { ssr: false },
);

const RASTER_TYPES = ["image/png", "image/jpeg", "image/webp"];

const SAMPLES = [
  { label: "Dragon (74 paths, 69 colours)", url: "/samples/dragon.svg" },
  { label: "Lion (124 paths, 13 colours)", url: "/samples/lion.svg" },
];

export default function Home() {
  const [svgURL, setSvgURL] = useState<string>("");
  const [busy, setBusy] = useState<string>("");

  const openFile = async (file: File) => {
    if (file.type === "image/svg+xml") {
      // An SVG opens as it is. Nothing leaves the computer.
      setSvgURL(URL.createObjectURL(file));
      return;
    }

    if (!RASTER_TYPES.includes(file.type)) {
      toast.error("Please choose an SVG, PNG, JPG or WebP file.");
      return;
    }

    // A raster has no paths, so trace it into an SVG first (in the browser).
    setBusy(`Tracing ${file.name} into vector paths…`);
    const started = performance.now();
    const response = await convertToSVGWithFallback(file, {
      colorMode: "color",
      optimizeForEditor: true,
    });
    setBusy("");

    if (response.status !== EnApiResponseStatus.Success || !response.data) {
      toast.error(response.message || "Could not trace this image.");
      return;
    }

    const seconds = ((performance.now() - started) / 1000).toFixed(1);
    console.log(`[intake] traced ${file.name} in ${seconds}s, ${response.data.length} chars`);
    const blob = new Blob([response.data], { type: "image/svg+xml" });
    setSvgURL(URL.createObjectURL(blob));
  };

  if (svgURL) {
    return (
      <main className="relative flex justify-center items-center w-full h-svh">
        <SvgEditContainer
          svg=""
          svgURL={svgURL}
          promptText=""
          refImageUrl=""
          refImagePath=""
          colorPalette=""
          refImageUsed={false}
          hiddenSaveButton={true}
          hiddenExportButton={false}
          style={EnSystemStyle.STRUCTURED}
          aspectRatio={EnAspectRatio.SQUARE}
          colorMode="color"
          selectedStyle=""
        />
      </main>
    );
  }

  return (
    <main className="intake min-h-svh flex flex-col items-center justify-center gap-8 p-6">
      <div className="max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d17b36]">
          Brushless · SVG Editor
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl">Edit any vector, path by path.</h1>
        <p className="mt-4 text-base opacity-80">
          Open an SVG, or a PNG/JPG that gets traced into an SVG first. Then recolour, erase
          and simplify it, and download the result.
        </p>
      </div>

      <label
        className="flex flex-col items-center justify-center gap-2 w-full max-w-xl h-48 border-2 border-dashed border-[#2b1a22]/30 rounded-2xl bg-white/60 cursor-pointer hover:border-[#d17b36]"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const file = e.dataTransfer.files?.[0];
          if (file) openFile(file);
        }}
      >
        <span className="font-semibold">{busy || "Drop a file here, or click to choose"}</span>
        <span className="text-sm opacity-70">SVG, PNG, JPG or WebP</span>
        <input
          type="file"
          accept=".svg,image/svg+xml,image/png,image/jpeg,image/webp"
          className="hidden"
          disabled={!!busy}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) openFile(file);
          }}
        />
      </label>

      <div className="flex flex-wrap justify-center gap-3">
        {SAMPLES.map((sample) => (
          <button
            key={sample.url}
            type="button"
            className="px-4 py-2 text-sm rounded-full border border-[#2b1a22]/25 hover:bg-[#2b1a22] hover:text-[#fcf9f2]"
            onClick={() => setSvgURL(sample.url)}
          >
            Try the {sample.label}
          </button>
        ))}
      </div>
    </main>
  );
}
