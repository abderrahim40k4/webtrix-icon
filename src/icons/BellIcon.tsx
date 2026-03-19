import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const BellIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 26 26">
        <path d="M2.74042 15.5938C2.51005 17.0597 3.54001 18.077 4.80106 18.584C9.63572 20.528 16.3636 20.528 21.1982 18.584C22.4593 18.077 23.4893 17.0597 23.259 15.5938C23.1174 14.693 22.4173 13.9429 21.8986 13.2105C21.2192 12.2393 21.1518 11.18 21.1517 10.053C21.1517 5.69768 17.5019 2.16699 12.9997 2.16699C8.49748 2.16699 4.84773 5.69768 4.84773 10.053C4.84762 11.18 4.78012 12.2393 4.10075 13.2105C3.58209 13.9429 2.882 14.693 2.74042 15.5938Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.75 22.75C10.6125 23.4237 11.7515 23.8333 13 23.8333C14.2485 23.8333 15.3876 23.4237 16.25 22.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </IconBase>
    );
  }
);

BellIcon.displayName = "BellIcon";
