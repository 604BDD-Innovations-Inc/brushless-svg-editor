// Subset of Brushless src/utils/palette/utils.ts: the colour-clustering helpers the editor uses.
import skmeans from "skmeans";

import {
  hexToLabUsingColor,
  labToHexUsingColor,
} from "@/utils/conversion/palette";

export const assignToNearestTarget = (
  originalLSA: number[][],
  targetLSA: number[][]
) => {
  return originalLSA.map((orig) => {
    let minDistance = Infinity;
    let nearestTarget = null;

    for (const target of targetLSA) {
      const distance = euclidienDistanceLAB(orig, target);
      if (distance < minDistance) {
        minDistance = distance;
        nearestTarget = target;
      }
    }

    return nearestTarget;
  });
};

export const quantizeColors = (colors: string[], targetColorCount: number) => {
  /*
  We are going to change the return, this takes in an array of colors 
  and returns a map of the array of colors to the target color.

  ["#f2f2", "#f3f3f3", "#f4f4f4", "#f5f5f5" ]

  when you run skmeans it will return you centroid and indxs


  */
  var colorsLAB = colors.map((color) => hexToLabUsingColor(color));
  const initCentroids = [];

  // let newColors = null;

  for (let i = 0; i < targetColorCount; i++) {
    initCentroids.push(colorsLAB[i]);
  }

  // ["#f2f2", "#f3f3f3", "#f4f4f4", "#f5f5f5" ]
  // LAB - [[1,2,3], [4,5,6], [7,8,9], [10,11,12]
  //targetColorCount = 3
  const result = skmeans<number[]>(
    colorsLAB, //[[1,2,3], [4,5,6], [7,8,9], [10,11,12]
    targetColorCount,
    initCentroids,
    undefined,
    euclidienDistanceLAB
  );
  const indices = result.idxs; //[1,0,2,1] //inital array sent
  const centroids = result.centroids; //[[1.5,4.2,3.4], [1.245, 4.5, 3.4], [3.2,1.2,4.3] ] = length of targetColorCount

  //what you need to return is uniqueColors to centroid in both hex codes
  //1. Convert centroid to hex codex from lab
  //2. For each index of colors, take out corresponding index from result.idx
  //3. Colors -> centroids

  /*
  {
    "f2f2f2" -> "fdrety",
    "f3f3f3" -> "fdrety",
    "f4f4f4" -> "f12324",
    "f5f5f5" -> "f87654"
  }
  */
  // newColors = indices
  //   .map((index) => centroids[index])
  //   .map((color) => convertLABtoHEX(color));

  /*
  Returns a map (object) that maps each original color to its
  nearest centroid color in HEX format. This provides a
  live view from the old color to the new color, which can
  be used to update path colors more efficiently.
  */
  const centroidHexColors = centroids.map((color) => labToHexUsingColor(color));

  const colorMap = colors.reduce((acc, color, index) => {
    const centroidIndex = indices[index];
    acc[color] = centroidHexColors[centroidIndex];
    return acc;
  }, {} as { [key: string]: string });

  return colorMap;
};

export const euclidienDistanceLAB = (
  color1: number[],
  color2: number[]
): number => {
  return Math.sqrt(
    (color1[0] - color2[0]) ** 2 +
      (color1[1] - color2[1]) ** 2 +
      (color1[2] - color2[2]) ** 2
  );
};
