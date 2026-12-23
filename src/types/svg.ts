// Copied from Brushless src/types/svg.ts (subset).
import type { Options } from "@image-tracer-ts/browser";

export interface IVectorizeOptions {
  preset?: keyof typeof Options.Presets;
  numberOfColors?: number;
  blurRadius?: number;
  scale?: number;
  // Path reduction options
  minShapeOutline?: number; // Discard tiny shapes (recommended: 5-15)
  lineErrorMargin?: number; // Allow line deviation (recommended: 2-4)
  curveErrorMargin?: number; // Allow curve deviation (recommended: 2-4)
  // Color clustering options
  colorClusteringCycles?: number; // Merge similar colors (recommended: 3-5)
  minColorQuota?: number; // Remove rare colors (recommended: 0.02)
  // Color mode
  colorMode?: "color" | "binary"; // Binary mode for black & white conversion
  optimizeForEditor?: boolean; // Use editor-optimized settings
}
