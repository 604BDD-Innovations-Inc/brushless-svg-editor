/**
 * Optimize SVG string using SVGO
 * - Merges paths with EXACTLY the same fill color (no color conversion)
 * - Optimizes path data commands
 * - Minimal cleanup without affecting colors
 *
 * Uses dynamic import to avoid SSR issues
 */
export const optimizeSvg = async (svgString: string): Promise<string> => {
  const { optimize } = await import("svgo/browser");

  const result = optimize(svgString, {
    plugins: [
      // Only use specific plugins - NO preset-default to avoid color changes
      {
        name: "mergePaths",
        params: {
          force: false, // Only merge paths with EXACTLY same attributes
          floatPrecision: 3,
        },
      },
      {
        name: "convertPathData",
        params: {
          floatPrecision: 3,
          removeUseless: true,
        },
      },
      // Cleanup plugins that don't affect colors
      "removeEmptyContainers",
      "removeEmptyAttrs",
      "removeUselessDefs",
    ],
  });

  return result.data;
};
