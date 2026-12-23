import { Button } from "@/components/ui/button";
import BaseTooltip from "@/components/shadcn-custom/BaseTooltip";

import { IconType } from "react-icons";

import { cn } from "@/lib/utils";

interface ItemToolMenuProps {
  icon: IconType;
  content: string | React.ReactNode;
  className?: string;
}

const ItemToolMenu = (props: ItemToolMenuProps) => {
  return (
    <BaseTooltip content={props.content} className="hidden mouse:block">
      <Button
        className={cn(
          "flex justify-center items-center p-1.5 size-fit aspect-square bg-transparent rounded transition-all duration-300 focus-visible:ring-0 hover:bg-foreground/15 sm:p-2 sm:rounded-md",
          props.className
        )}
      >
        <props.icon className="size-3.5 fill-foreground sm:size-5" />
      </Button>
    </BaseTooltip>
  );
};

export default ItemToolMenu;
