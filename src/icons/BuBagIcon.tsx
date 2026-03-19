import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const BuBagIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 18 18">
        <g clipPath="url(#clip0_4396_8223)">
      <path d="M1.5 10.5C1.5 7.87005 1.5 6.55502 2.18097 5.66994C2.30563 5.50791 2.44492 5.35934 2.59682 5.22637C3.42658 4.5 4.65939 4.5 7.125 4.5H10.875C13.3406 4.5 14.5734 4.5 15.4032 5.22637C15.5551 5.35934 15.6943 5.50791 15.819 5.66994C16.5 6.55502 16.5 7.87005 16.5 10.5C16.5 13.1299 16.5 14.445 15.819 15.3301C15.6943 15.4921 15.5551 15.6406 15.4032 15.7736C14.5734 16.5 13.3406 16.5 10.875 16.5H7.125C4.65939 16.5 3.42658 16.5 2.59682 15.7736C2.44492 15.6406 2.30563 15.4921 2.18097 15.3301C1.5 14.445 1.5 13.1299 1.5 10.5Z" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M12 4.5C12 3.08579 12 2.37868 11.5606 1.93934C11.1213 1.5 10.4142 1.5 9 1.5C7.5858 1.5 6.87868 1.5 6.43934 1.93934C6 2.37868 6 3.08579 6 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 8.25C8.17155 8.25 7.5 8.7537 7.5 9.375C7.5 9.9963 8.17155 10.5 9 10.5C9.82845 10.5 10.5 11.0037 10.5 11.625C10.5 12.2463 9.82845 12.75 9 12.75M9 8.25C9.6531 8.25 10.2087 8.56305 10.4146 9M9 8.25V7.5M9 12.75C8.3469 12.75 7.7913 12.4369 7.58535 12M9 12.75V13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M4.5 9H1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M16.5 9H13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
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

BuBagIcon.displayName = "BuBagIcon";
