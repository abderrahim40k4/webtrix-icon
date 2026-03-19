import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const HalfcirdownloadIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 18 18">
        <path d="M2.32126 7.5C2.27431 7.84275 2.25 8.19337 2.25 8.55C2.25 12.5264 5.27207 15.75 9.00003 15.75C12.7279 15.75 15.75 12.5264 15.75 8.55C15.75 8.19337 15.7257 7.84275 15.6787 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M9.00003 9.75V2.25M9.00003 9.75C8.47481 9.75 7.49365 8.25427 7.125 7.875M9.00003 9.75C9.52518 9.75 10.5063 8.25427 10.875 7.875" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </IconBase>
    );
  }
);

HalfcirdownloadIcon.displayName = "HalfcirdownloadIcon";
