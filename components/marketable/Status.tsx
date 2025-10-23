import React, { forwardRef, memo } from "react";
import { cn, Chip } from "@heroui/react";

import type { SafetyRating } from "./data";

export interface SafetyStatusProps
  extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  safety: SafetyRating;
}

const safetyColorMap: Record<SafetyRating, string> = {
  High: "success",
  Medium: "warning",
  Low: "danger",
  Unknown: "default",
};

export const SafetyStatus = memo(
  forwardRef<HTMLDivElement, SafetyStatusProps>((props, forwardedRef) => {
    const { className, safety } = props;
    const color = safetyColorMap[safety] as
      | "success"
      | "warning"
      | "danger"
      | "default";

    return (
      <div ref={forwardedRef} className={cn("flex w-fit", className)}>
        <Chip color={color} size="sm" variant="flat">
          {safety}
        </Chip>
      </div>
    );
  }),
);

SafetyStatus.displayName = "SafetyStatus";
