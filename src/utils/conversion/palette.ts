// Subset of Brushless src/utils/conversion/palette.ts.
import Color from "color";

export const hexToLabUsingColor = (hexCode: string): number[] => {
  const lab = Color(hexCode).lab().array();

  return lab;
};

export const labToHexUsingColor = (labColor: number[]): string => {
  const hex = Color.lab(labColor[0], labColor[1], labColor[2]).hex();

  return hex;
};
