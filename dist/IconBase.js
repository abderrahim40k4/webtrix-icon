import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
export const IconBase = React.forwardRef(({ size = 24, strokeWidth = 2, children, ...props }, ref) => {
    return (_jsx("svg", { ref: ref, xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", ...props, children: children }));
});
IconBase.displayName = "IconBase";
