import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const BuilldingIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 18 18">
        <g clipPath="url(#clip0_4396_8167)">
      <path d="M9 16.5V4.5C9 3.08579 9 2.37868 8.56065 1.93934C8.1213 1.5 7.41422 1.5 6 1.5H4.5C3.08579 1.5 2.37868 1.5 1.93934 1.93934C1.5 2.37868 1.5 3.08579 1.5 4.5V13.5C1.5 14.9142 1.5 15.6213 1.93934 16.0607C2.37868 16.5 3.08579 16.5 4.5 16.5H9Z" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M9 16.5H13.5C14.9142 16.5 15.6213 16.5 16.0607 16.0606C16.5 15.6213 16.5 14.9142 16.5 13.5V9C16.5 7.5858 16.5 6.87868 16.0607 6.43934C15.6213 6 14.9142 6 13.5 6H9" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M13.875 12H11.625M13.875 9H11.625" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6.375 10.5H4.125M6.375 7.5H4.125M6.375 4.5H4.125" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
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

BuilldingIcon.displayName = "BuilldingIcon";
