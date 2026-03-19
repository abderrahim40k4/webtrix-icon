import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const LinearChartIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 18 18">
        <path d="M15.75 15.75H7.5C5.02513 15.75 3.78769 15.75 3.01885 14.9812C2.25 14.2123 2.25 12.9748 2.25 10.5V2.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M5.99805 12.749C8.64669 12.749 14.1844 11.6509 14.0237 4.82427M12.3667 6.03202L13.7793 4.60935C13.9244 4.46321 14.1601 4.46211 14.3066 4.6069L15.7481 6.03202" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </IconBase>
    );
  }
);

LinearChartIcon.displayName = "LinearChartIcon";
