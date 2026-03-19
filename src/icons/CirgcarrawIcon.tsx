import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const CirgcarrawIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 34 34">
        <g clipPath="url(#clip0_4397_8431)">
      <path d="M9.90008 24.0418C5.99487 20.1366 5.99487 13.8048 9.90008 9.89964C13.8053 5.99439 20.137 5.99443 24.0422 9.89964C27.9475 13.8049 27.9475 20.1365 24.0422 24.0418C20.137 27.947 13.8053 27.947 9.90008 24.0418Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M19.0923 14.8495L14.1425 19.7992M19.7996 19.092C19.7996 19.092 20.4517 14.7945 19.7996 14.1423C19.1473 13.4901 14.8498 14.1424 14.8498 14.1424" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <defs>
      <clipPath>
      <rect fill="white" transform="translate(33.9414 16.9707) rotate(135)"/>
      </clipPath>
      </defs>
      </IconBase>
    );
  }
);

CirgcarrawIcon.displayName = "CirgcarrawIcon";
