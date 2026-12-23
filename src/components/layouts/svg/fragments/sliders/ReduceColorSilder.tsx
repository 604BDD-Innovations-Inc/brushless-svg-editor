"use client";

import { useEffect, useRef, useState } from "react";

import { TransientToolChildProps } from "../../tools/TransientTool";

import {
  MIN_STEPS_REDUCE_COLOR,
  MAX_STEPS_REDUCE_COLOR,
  MIN_LOTS_COLOR_PALETTE,
} from "@/config/config";

import {
  getReducedColorCount,
  newReduceColorPalette,
} from "@/utils/svg/reduce";

import { useSvgEditStore } from "@/store/SvgStore";

const ReduceColorSlider = (props: TransientToolChildProps) => {
  const stateSvgEdit = useSvgEditStore((state) => state);
  const reduceColorSliderRef = useRef<HTMLDivElement>(null);
  const [selectedStep, setSelectedStep] = useState<number>(
    MAX_STEPS_REDUCE_COLOR,
  );
  const [maxStepsForSlider, setMaxStepsForSlider] = useState<number>(0); //figure out to not flicker
  const [stepToTargetColorCountMap, setStepToTargetColorCountMap] = useState<{
    [key: number]: number;
  }>({});

  const initSlider = () => {
    /*
      This will take the local copy of the current state that we are operating on 
      from the props.localCopyOfCurrentState and then compute the steps required 
      and also the target color at each step
    */
    if (!props.localCopyOfCurrentState) return;

    if (
      props.localCopyOfCurrentState.uniqueColors.length <=
      MIN_STEPS_REDUCE_COLOR
    )
      return;

    const uniqueColorsCount = props.localCopyOfCurrentState.uniqueColors.length;
    const reductionMap = getReducedColorCount(uniqueColorsCount);
    const maxStepCount = Math.max(
      ...Object.keys(reductionMap).map((key) => parseInt(key, 10)),
    );
    setMaxStepsForSlider(maxStepCount);
    setSelectedStep(maxStepCount);
    setStepToTargetColorCountMap(reductionMap);
  };

  const handleReduceColors = async (step: number) => {
    setSelectedStep(step);
    const targetColorCount = stepToTargetColorCountMap[step];
    newReduceColorPalette(
      targetColorCount,
      stateSvgEdit,
      props.localCopyOfCurrentState!,
    );
  };

  useEffect(() => {
    initSlider();

    return () => {
      if (props.handleDestruction) {
        props.handleDestruction();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={reduceColorSliderRef}
      className="flex flex-col items-center gap-y-3 p-1.5 w-full h-fit rounded-lg sm:p-3 xl:p-4"
    >
      {props.localCopyOfCurrentState &&
      props.localCopyOfCurrentState.uniqueColors.length <=
        MIN_LOTS_COLOR_PALETTE ? (
        <span className="text-xs font-semibold text-sections text-center mxs:text-sm">
          Need to have more than {MIN_LOTS_COLOR_PALETTE} colors to reduce.
        </span>
      ) : (
        <>
          <span className="text-xs font-semibold text-sections mxs:text-sm text-nowrap">
            Reduce colors by dragging
          </span>
          <input
            type="range"
            className="input-range-slider"
            min={MIN_STEPS_REDUCE_COLOR}
            max={maxStepsForSlider}
            value={selectedStep}
            onChange={(e) => {
              const step = parseInt(e.target.value);
              handleReduceColors(step);
            }}
          />
        </>
      )}
    </div>
  );
};

export default ReduceColorSlider;
