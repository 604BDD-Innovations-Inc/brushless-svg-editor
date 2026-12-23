// Only calculateAspectRatio is used by the editor (copied from Brushless src/utils/common/specify.ts).
export const calculateAspectRatio = (
  width: string | null,
  height: string | null
): string => {
  if (!width || !height) return "aspect-auto";

  const widthNum = parseFloat(width);
  const heightNum = parseFloat(height);

  if (!widthNum || !heightNum) return "aspect-auto";

  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

  const divisor = gcd(widthNum, heightNum);
  const ratioWidth = Math.round(widthNum / divisor);
  const ratioHeight = Math.round(heightNum / divisor);

  return `aspect-[${ratioWidth}/${ratioHeight}]`;
};
