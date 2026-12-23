// Stand-in for Brushless's animated gradient background, shown while the canvas loads.
import { cn } from "@/lib/utils";

const InteractiveGradientBlobs = ({
  className,
}: {
  className?: string;
  opacityMultiplier?: number;
  sizeMultiplier?: number;
  autoMove?: boolean;
}) => (
  <div
    className={cn("animate-pulse", className)}
    style={{
      background:
        "radial-gradient(circle at 30% 30%, hsl(174 100% 40% / 0.35), transparent 55%), radial-gradient(circle at 70% 70%, hsl(28 61% 52% / 0.30), transparent 55%)",
    }}
  />
);

export default InteractiveGradientBlobs;
