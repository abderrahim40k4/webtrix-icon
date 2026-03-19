import * as React from "react";
import { IconProps } from "./types";

export const IconBase = React.forwardRef<SVGSVGElement, IconProps>(
  ({ size = 24, strokeWidth = 2, children, ...props }, ref) => {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        {children}
      </svg>
    );
  }
);

IconBase.displayName = "IconBase";