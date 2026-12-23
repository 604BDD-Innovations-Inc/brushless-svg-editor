import {
  MIN_STEPS_REDUCE_COLOR,
  MAX_STEPS_REDUCE_COLOR,
  SMALL_THRESHOLD_REDUCE_COLOR,
  LINEAR_STEP_THRESHOLD_REDUCE_COLOR,
} from "@/config/config";

import { IStateSvgEditor } from "@/types/svgEditor";

import { quantizeColors, assignToNearestTarget } from "@/utils/palette/utils";
import {
  hexToLabUsingColor,
  labToHexUsingColor,
} from "@/utils/conversion/palette";

const reduceN = (
  n: number,
  initialN: number,
  step: number,
  totalSteps: number,
  lambdaForExponentialDecay: number
) => {
  if (step === totalSteps) {
    return n;
  }

  if (step === LINEAR_STEP_THRESHOLD_REDUCE_COLOR) {
    return LINEAR_STEP_THRESHOLD_REDUCE_COLOR;
  }

  if (n > LINEAR_STEP_THRESHOLD_REDUCE_COLOR) {
    if (n <= SMALL_THRESHOLD_REDUCE_COLOR) {
      const extraAmount = Math.max(0, n - step);
      const reduction =
        1 + extraAmount / (step - LINEAR_STEP_THRESHOLD_REDUCE_COLOR);
      const reducedValue = Math.max(
        n - reduction,
        LINEAR_STEP_THRESHOLD_REDUCE_COLOR + 1
      );
      return reducedValue;
    } else {
      const decayValue =
        initialN *
        Math.exp(lambdaForExponentialDecay * (step - MAX_STEPS_REDUCE_COLOR));
      return decayValue;
    }
  } else {
    return Math.max(MIN_STEPS_REDUCE_COLOR, n - 1);
  }
};

const getLambdaForExponentialDecay = (
  totalColors: number,
  targetValue: number,
  stepDiff: number = 10
) => {
  /**
   * This is for getting the lambda value for exponential decay
   */
  return (-1 * Math.log(targetValue / totalColors)) / stepDiff;
};

const newUpdatePathColors = (
  pathColors: { [key: string]: string },
  colorMap: { [key: string]: string }
) => {
  /*
  By using a color map, we can easily replace each color
  in pathColors with the color of its closest centroid.
  
  This is more efficient because we don't need to rely
  on the order or index of the array, instead we use the
  key to directly find the right color.
  */

  const updatedPathColors: { [key: string]: string } = {};
  Object.keys(pathColors).forEach((pathId) => {
    const oldColor = pathColors[pathId];
    const newColor = colorMap[oldColor];
    updatedPathColors[pathId] = newColor;
  });

  return updatedPathColors;
};

export const computeStepsRequired = (uniqueColors: number) => {
  /**
   * This is for getting the max value of steps in the UI bar
   */
  if (uniqueColors >= MAX_STEPS_REDUCE_COLOR) return MAX_STEPS_REDUCE_COLOR;

  return uniqueColors;
};

export const getReducedColorCount = (n: number) => {
  /**
   * This is for getting the reduced color count for exponential decay
   */
  if (n <= MIN_STEPS_REDUCE_COLOR) {
    throw new Error(`Colors must be greater than ${MIN_STEPS_REDUCE_COLOR}`);
  }

  const initialN = n;
  let currentN = n;
  const stepsRequired = computeStepsRequired(n);
  const reductions: { [key: number]: number } = {};
  const lambdaForExponentialDecay = getLambdaForExponentialDecay(
    initialN,
    15,
    MAX_STEPS_REDUCE_COLOR - LINEAR_STEP_THRESHOLD_REDUCE_COLOR
  );

  for (let step = stepsRequired; step >= MIN_STEPS_REDUCE_COLOR; step--) {
    currentN = Math.ceil(
      reduceN(
        currentN,
        initialN,
        step,
        stepsRequired,
        lambdaForExponentialDecay
      )
    );
    reductions[step] = currentN;
  }

  return reductions;
};

export const getColorFrequency = (colors: string[]) => {
  return colors.reduce((acc, color) => {
    acc[color] = (acc[color] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });
};

export const newReduceColorPalette = (
  targetColorCount: number,
  currentState: IStateSvgEditor,
  workingState: IStateSvgEditor
) => {
  const { setSvgContent, setPathColors, setUniqueColors } = currentState;
  const { uniqueColors, pathColors } = workingState;

  const newColors = quantizeColors(uniqueColors, targetColorCount);

  //once you get the map -> you need to update path,
  //foreach path find the pathcolor in the newColors map and map it to value of newColors
  const newPathColors = newUpdatePathColors(pathColors, newColors);
  const reducedPalette = Array.from(new Set(Object.values(newColors))); // Object.values(newColors)

  setPathColors(newPathColors);
  setUniqueColors(reducedPalette);
  // setSvgContent(document.querySelector("#svgContainer svg")?.outerHTML!);
};

export const applyPalette = async (
  colors: string[],
  state: IStateSvgEditor
) => {
  const { currentColorPalette, setSvgContent, setPathColors, setUniqueColors } =
    state;

  const colorsLAB = Object.values(currentColorPalette).map((color) =>
    hexToLabUsingColor(color)
  );

  const customLSA = colors.map((color) => hexToLabUsingColor(color));
  const newColorsLAB = assignToNearestTarget(colorsLAB, customLSA);
  const newColorsHEX = newColorsLAB.map((color) => labToHexUsingColor(color!));

  const colorMap = Object.keys(currentColorPalette).reduce(
    (acc, key, index) => {
      acc[currentColorPalette[key]] = newColorsHEX[index];
      return acc;
    },
    {} as { [key: string]: string }
  );

  const newPathColors = newUpdatePathColors(currentColorPalette, colorMap);
  const reducedPalette = Array.from(new Set(Object.values(colorMap)));

  setPathColors(newPathColors);
  setUniqueColors(reducedPalette);
  // setSvgContent(document.querySelector("#svgContainer svg")?.outerHTML!);

  return;
};
