import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const MessageIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 26 26">
        <path d="M8.66699 14.6247H17.3337M8.66699 9.20801H13.0003" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6.60737 20.583C5.19892 20.4445 4.1438 20.0214 3.43619 19.3138C2.16699 18.0447 2.16699 16.0018 2.16699 11.9163V11.3747C2.16699 7.28917 2.16699 5.24642 3.43619 3.97721C4.7054 2.70801 6.74815 2.70801 10.8337 2.70801H15.167C19.2525 2.70801 21.2953 2.70801 22.5644 3.97721C23.8337 5.24642 23.8337 7.28917 23.8337 11.3747V11.9163C23.8337 16.0018 23.8337 18.0447 22.5644 19.3138C21.2953 20.583 19.2525 20.583 15.167 20.583C14.5598 20.5966 14.0762 20.6427 13.6011 20.7509C12.3029 21.0498 11.1007 21.7141 9.91268 22.2935C8.21989 23.1189 7.37349 23.5316 6.84232 23.1452C5.82616 22.3884 6.81941 20.0434 7.04199 18.958" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </IconBase>
    );
  }
);

MessageIcon.displayName = "MessageIcon";
