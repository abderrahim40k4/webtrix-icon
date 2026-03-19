import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const PlushybridestorckIcon = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="0 0 24 24">
        <path d="M2 12C2 6.4772 6.47715 2 12 2C17.5229 2 22 6.4772 22 12C22 17.5229 17.5229 22 12 22M2.48687 15.091C2.81448 16.1 3.29816 17.0387 3.90941 17.8785M6.1215 20.0906C6.96148 20.7019 7.90032 21.1857 8.90952 21.5133" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12.0004 7.75735L12 16.2422M16.2422 11.9991L7.75736 11.9995" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </IconBase>
    );
  }
);

PlushybridestorckIcon.displayName = "PlushybridestorckIcon";
