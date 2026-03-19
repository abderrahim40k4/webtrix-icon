import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const PlateIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 18 18">
        <g clipPath="url(#clip0_4396_8180)">
      <path d="M12.5 10.5H5.5C3.86039 10.5 3.04058 10.5 2.45945 10.9069C2.24446 11.0575 2.05745 11.2444 1.90691 11.4595C1.5 12.0406 1.5 12.8604 1.5 14.5C1.5 15.3198 1.5 15.7297 1.70345 16.0203C1.77873 16.1278 1.87223 16.2213 1.97972 16.2965C2.27029 16.5 2.68019 16.5 3.5 16.5H14.5C15.3198 16.5 15.7297 16.5 16.0203 16.2965C16.1278 16.2213 16.2213 16.1278 16.2965 16.0203C16.5 15.7297 16.5 15.3198 16.5 14.5C16.5 12.8604 16.5 12.0406 16.0931 11.4595C15.9425 11.2444 15.7556 11.0575 15.5405 10.9069C14.9594 10.5 14.1396 10.5 12.5 10.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M15 10.5L14.6948 7.75305C14.4833 5.84897 14.3774 4.89692 13.7367 4.32346C13.096 3.75 12.1381 3.75 10.2223 3.75H7.77773C5.86189 3.75 4.90398 3.75 4.26327 4.32346C3.62257 4.89692 3.51678 5.84897 3.30521 7.75305L3 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8.625 1.5H10.5M10.5 1.5H12.375M10.5 1.5V3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6.75 13.125L7.49711 13.6231C7.74353 13.7873 8.03303 13.875 8.3292 13.875H9.6708C9.96697 13.875 10.2565 13.7873 10.5029 13.6231L11.25 13.125" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6 6H7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </g>
      <defs>
      <clipPath>
      <rect fill="white"/>
      </clipPath>
      </defs>
      </IconBase>
    );
  }
);

PlateIcon.displayName = "PlateIcon";
