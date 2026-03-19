import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const RgcoarrawIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 19 19">
        <path d="M13.459 5.54199L4.75068 14.2503" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8.70837 4.85413C8.70837 4.85413 13.1682 4.47818 13.845 5.15498C14.5219 5.83179 14.1458 10.2917 14.1458 10.2917" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </IconBase>
    );
  }
);

RgcoarrawIcon.displayName = "RgcoarrawIcon";
