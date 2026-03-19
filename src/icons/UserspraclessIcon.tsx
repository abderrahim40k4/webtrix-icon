import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const UserspraclessIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 18 18">
        <g clipPath="url(#clip0_4396_8174)">
      <path d="M9.75 2.25173C9.39743 2.25 9.02303 2.25 8.625 2.25C5.26624 2.25 3.58687 2.25 2.54343 3.29343C1.5 4.33687 1.5 6.01624 1.5 9.375C1.5 12.7337 1.5 14.4131 2.54343 15.4566C3.58687 16.5 5.26624 16.5 8.625 16.5C11.9837 16.5 13.6631 16.5 14.7066 15.4566C15.75 14.4131 15.75 12.7337 15.75 9.375C15.75 8.97697 15.75 8.60257 15.7483 8.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M13.875 1.5L14.0684 2.02277C14.3221 2.70827 14.4489 3.05102 14.699 3.30104C14.949 3.55108 15.2917 3.6779 15.9772 3.93156L16.5 4.125L15.9772 4.31844C15.2917 4.5721 14.949 4.69893 14.699 4.94896C14.4489 5.19898 14.3221 5.54173 14.0684 6.22723L13.875 6.75L13.6816 6.22723C13.4279 5.54173 13.3011 5.19898 13.051 4.94896C12.801 4.69893 12.4582 4.5721 11.7727 4.31844L11.25 4.125L11.7727 3.93156C12.4582 3.6779 12.801 3.55108 13.051 3.30104C13.3011 3.05102 13.4279 2.70827 13.6816 2.02277L13.875 1.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M5.25 13.125C6.99878 11.2934 10.2324 11.2071 12 13.125M10.4963 7.5C10.4963 8.53552 9.65565 9.375 8.61862 9.375C7.58167 9.375 6.74098 8.53552 6.74098 7.5C6.74098 6.46447 7.58167 5.625 8.61862 5.625C9.65565 5.625 10.4963 6.46447 10.4963 7.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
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

UserspraclessIcon.displayName = "UserspraclessIcon";
