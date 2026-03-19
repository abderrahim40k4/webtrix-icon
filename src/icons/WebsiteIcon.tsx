import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const WebsiteIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 18 18">
        <path d="M1.875 9C1.875 5.64124 1.875 3.96187 2.91843 2.91843C3.96187 1.875 5.64124 1.875 9 1.875C12.3587 1.875 14.0381 1.875 15.0816 2.91843C16.125 3.96187 16.125 5.64124 16.125 9C16.125 12.3587 16.125 14.0381 15.0816 15.0816C14.0381 16.125 12.3587 16.125 9 16.125C5.64124 16.125 3.96187 16.125 2.91843 15.0816C1.875 14.0381 1.875 12.3587 1.875 9Z" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M1.875 6.75H16.125" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M9.75 9.75H12.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.75 12.75H11.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5.25 4.5H5.25673" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8.25 4.5H8.25675" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6.75 6.75V16.125" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </IconBase>
    );
  }
);

WebsiteIcon.displayName = "WebsiteIcon";
