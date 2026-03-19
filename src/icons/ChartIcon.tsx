import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const ChartIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 18 18">
        <path d="M5.25 13.5V12M9 13.5V11.25M12.75 13.5V9.75M1.875 9C1.875 5.64124 1.875 3.96187 2.91843 2.91843C3.96187 1.875 5.64124 1.875 9 1.875C12.3587 1.875 14.0381 1.875 15.0816 2.91843C16.125 3.96187 16.125 5.64124 16.125 9C16.125 12.3587 16.125 14.0381 15.0816 15.0816C14.0381 16.125 12.3587 16.125 9 16.125C5.64124 16.125 3.96187 16.125 2.91843 15.0816C1.875 14.0381 1.875 12.3587 1.875 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4.49414 8.61448C6.11047 8.66833 9.77557 8.42436 11.8603 5.11575M10.4942 4.71602L11.9008 4.48963C12.0723 4.46779 12.324 4.60315 12.3859 4.76449L12.7578 5.99332" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </IconBase>
    );
  }
);

ChartIcon.displayName = "ChartIcon";
