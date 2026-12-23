/**
 * Subset of Brushless src/utils/conversion/image.ts: the IN-BROWSER tracer.
 *
 * Production has two ways to turn a raster (PNG/JPG) into SVG:
 *   1. The free /svg-edit page sends the picture to Recraft (fal.ai model
 *      `fal-ai/recraft/vectorize`, about $0.01 a call, needs a server key).
 *   2. This file: `convertToSVGWithFallback`, which traces in the browser with
 *      image-tracer-ts and falls back to a server tracer if that fails. The
 *      editor's Black & White tool uses it.
 *
 * This copy keeps tier 2's browser part only, so the project runs with no key
 * and no server. The function bodies below are unchanged from production,
 * except the server fallback at the end, which now returns an error instead.
 */
import { EnAspectRatio } from "@/types/styles";
import { IVectorizeOptions } from "@/types/svg";
import { IApiResponse, EnApiResponseStatus } from "@/types/api";

import { optimizeSvg } from "../svg/optimize";

const convertToGrayscale = (imageData: ImageData): ImageData => {
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    // Use luminance formula for grayscale conversion
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    data[i] = gray; // R
    data[i + 1] = gray; // G
    data[i + 2] = gray; // B
    // Alpha (data[i + 3]) remains unchanged
  }
  return imageData;
};

const attemptVectorization = async (
  imageData: ImageData,
  options: IVectorizeOptions,
): Promise<string> => {
  // Dynamic import to avoid SSR issues
  const { ImageTracerBrowser, Options } =
    await import("@image-tracer-ts/browser");

  const { preset, ...customOptions } = options;

  // Get preset options if specified
  const presetOptions = preset
    ? Options.Presets[preset as keyof typeof Options.Presets]
    : {};

  // Merge preset with custom options
  const finalOptions = {
    ...presetOptions,
    ...customOptions,
  };

  // Convert ImageData to SVG
  const svgString = await ImageTracerBrowser.fromImageData(
    imageData,
    finalOptions,
  );

  if (!svgString || svgString.length < 100) {
    throw new Error("Vectorization produced invalid output");
  }

  // Optimize SVG with SVGO (merge paths, optimize path data)
  const optimizedSvg = await optimizeSvg(svgString);

  return optimizedSvg;
};

export const vectorizeImageData = async (
  imageData: ImageData,
  options: IVectorizeOptions = {},
): Promise<string> => {
  // Binary mode: Convert to grayscale first, then use 2 colors
  if (options.colorMode === "binary") {
    imageData = convertToGrayscale(imageData);
  }

  // Binary mode: Use grayscale preset with 2 colors (black & white)
  const binarySettings =
    options.colorMode === "binary"
      ? {
          preset: "grayscale" as const,
          numberOfColors: 2, // Only black and white
          colorClusteringCycles: 3, // Merge similar tones
        }
      : {};

  // Editor-optimized preset for fewer paths (color clustering + path reduction)
  const editorOptimizedSettings = options.optimizeForEditor
    ? {
        // Color clustering to merge similar colors
        colorClusteringCycles: 5, // Merge similar colors aggressively
        minColorQuota: 0.02, // Remove colors with < 2% pixels
        numberOfColors: 12, // Slightly reduce color count
        // Path simplification
        minShapeOutline: 15, // Discard small shapes
        lineErrorMargin: 3, // Moderate line simplification
        curveErrorMargin: 3, // Moderate curve simplification
        blurRadius: 1, // Light noise reduction
      }
    : {};

  // Try with default quality settings first
  try {
    return await attemptVectorization(imageData, {
      preset: options.colorMode === "binary" ? "grayscale" : "default",
      numberOfColors: options.colorMode === "binary" ? 2 : 16,
      scale: 1,
      ...binarySettings,
      ...editorOptimizedSettings,
      ...options,
    });
  } catch (error) {
    console.warn(
      "Vectorization failed with default settings, trying simplified settings...",
      error,
    );
  }

  // Fallback 1: Try with posterized preset (more stable)
  try {
    return await attemptVectorization(imageData, {
      preset: "posterized2",
      numberOfColors: 8,
      blurRadius: 1,
      scale: 1,
    });
  } catch (error) {
    console.warn(
      "Vectorization failed with posterized preset, trying basic settings...",
      error,
    );
  }

  // Fallback 2: Try with minimal colors
  try {
    return await attemptVectorization(imageData, {
      preset: "default",
      numberOfColors: 4,
      blurRadius: 2,
      scale: 1,
    });
  } catch (error) {
    console.error("All vectorization attempts failed", error);
    throw new Error("Failed to vectorize image. The image may be too complex.");
  }
};


/**
 * Opaque ground the vectorizer composites onto before tracing.
 *
 * WHY: a 2D canvas starts fully transparent, so a PNG with alpha used to reach
 * the tracer with its transparent regions at alpha 0. The tracer averages alpha
 * into each palette colour and re-emits it as an `opacity` attribute, so an
 * image whose ink is anti-aliased (no fully opaque pixel anywhere) traced to
 * paths at `opacity="0.2"` — present in the DOM, invisible on screen. Neither
 * SVGO nor the tracer options can undo that; it has to be prevented at the
 * source, by giving the image something solid to sit on.
 *
 * White specifically: a traced SVG is an opaque artwork by design — the
 * vectorizer's job is "same picture, now scalable", not "same picture, now
 * cut out". Transparency carries no meaning in its output, and white is what the
 * artwork was authored against and what the preview and page render on. If you
 * want the background GONE rather than flattened, that is /remove-bg, which is a
 * different pipeline entirely (see below).
 */
const VECTORIZER_BACKGROUND_COLOR = "#ffffff";

export const urlToImageData = async (
  url: string,
  maxDimension?: number,
  /**
   * Opt-in opaque ground, painted before the image is drawn. Omitted (the
   * default) preserves the source's alpha exactly as before — only the
   * vectorizer path passes this, so no other caller inherits flattening.
   */
  backgroundColor?: string,
): Promise<ImageData> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      // Downscale if maxDimension is specified and image exceeds it
      if (maxDimension && (width > maxDimension || height > maxDimension)) {
        const ratio = Math.min(maxDimension / width, maxDimension / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Failed to get canvas context"));
        return;
      }
      // Paint the ground FIRST, then the image over it, so the browser does the
      // alpha compositing and every pixel handed to the tracer is opaque.
      if (backgroundColor) {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(ctx.getImageData(0, 0, width, height));
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = url;
  });
};

export const convertToSVGWithFallback = async (
  input: string | File,
  options?: {
    aspectRatio?: EnAspectRatio;
    style?: string;
    colorMode?: "color" | "binary";
    userId?: string;
    forceServer?: boolean; // Skip client-side for SVG editor compatibility
    optimizeForEditor?: boolean; // Reduce paths for SVG editor
  },
): Promise<IApiResponse<string>> => {
  // If forceServer is true, skip client-side and go directly to server
  if (!options?.forceServer) {
    try {
      // Get ImageData from input
      // Downscale to 1024px for SVG editor (balanced quality/performance)
      const maxDimension = options?.optimizeForEditor ? 1024 : undefined;
      let imageData: ImageData;
      // These two calls are the ONLY places the tracer's ImageData is produced,
      // which is what confines the opaque ground to the vectorizer: /remove-bg
      // goes through submitRemoveBGCommand -> removeBackgroundAPI and never
      // reaches this function, so its output stays transparent.
      if (typeof input === "string") {
        imageData = await urlToImageData(
          input,
          maxDimension,
          VECTORIZER_BACKGROUND_COLOR,
        );
      } else {
        const url = URL.createObjectURL(input);
        imageData = await urlToImageData(
          url,
          maxDimension,
          VECTORIZER_BACKGROUND_COLOR,
        );
        URL.revokeObjectURL(url);
      }

      // Try client-side vectorization first
      const svgString = await vectorizeImageData(imageData, {
        optimizeForEditor: options?.optimizeForEditor,
        colorMode: options?.colorMode,
      });
      return {
        status: EnApiResponseStatus.Success,
        data: svgString,
        message: "Successfully converted to SVG (client-side)",
      };
    } catch (error) {
      console.warn(
        "Client vectorization failed, using server fallback:",
        error,
      );
    }
  }

  // Server-side conversion: removed in this standalone copy (production calls
  // a server action here). The `options` fields it used stay in the signature.
  void options?.aspectRatio;
  void options?.style;
  void options?.userId;
  return {
    status: EnApiResponseStatus.Error,
    data: "",
    message: "In-browser tracing failed and this copy has no server tracer.",
  };
};
