#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });
const ICONS_DIR = path.resolve(process.cwd(), "src/icons");

function toPascalCase(value) {
  return value
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function normalizeComponentName(name) {
  const base = toPascalCase(name).replace(/Icon$/i, "");
  return `${base}Icon`;
}

function extractSvg(svgInput) {
  const match = svgInput.match(/<svg[\s\S]*?<\/svg>/i);
  return match ? match[0].trim() : "";
}

function getViewBox(svg) {
  const match = svg.match(/viewBox=["']([^"']+)["']/i);
  return match ? match[1] : "0 0 24 24";
}

function stripOuterSvg(svg) {
  return svg
    .replace(/^[\s\S]*?<svg[^>]*>/i, "")
    .replace(/<\/svg>[\s\S]*$/i, "")
    .trim();
}

function normalizeSvgToJsx(svgInput) {
  let svg = extractSvg(svgInput);

  if (!svg) {
    throw new Error("No valid <svg>...</svg> found.");
  }

  svg = svg.replace(/<\?xml[\s\S]*?\?>/gi, "");
  svg = svg.replace(/<!--([\s\S]*?)-->/g, "");

  const viewBox = getViewBox(svg);
  let inner = stripOuterSvg(svg);

  inner = inner.replace(/\s(width|height)=["'][^"']*["']/gi, "");
  inner = inner.replace(/\sxmlns(:xlink)?=["'][^"']*["']/gi, "");
  inner = inner.replace(/\sxml:space=["'][^"']*["']/gi, "");
  inner = inner.replace(/\sversion=["'][^"']*["']/gi, "");
  inner = inner.replace(/\sid=["'][^"']*["']/gi, "");
  inner = inner.replace(/\sdata-name=["'][^"']*["']/gi, "");

  inner = inner.replace(/stroke-width=/gi, "strokeWidth=");
  inner = inner.replace(/stroke-linecap=/gi, "strokeLinecap=");
  inner = inner.replace(/stroke-linejoin=/gi, "strokeLinejoin=");
  inner = inner.replace(/stroke-miterlimit=/gi, "strokeMiterlimit=");
  inner = inner.replace(/fill-rule=/gi, "fillRule=");
  inner = inner.replace(/clip-rule=/gi, "clipRule=");
  inner = inner.replace(/clip-path=/gi, "clipPath=");
  inner = inner.replace(/fill-opacity=/gi, "fillOpacity=");
  inner = inner.replace(/stroke-opacity=/gi, "strokeOpacity=");
  inner = inner.replace(/stroke-dasharray=/gi, "strokeDasharray=");
  inner = inner.replace(/stroke-dashoffset=/gi, "strokeDashoffset=");
  inner = inner.replace(/class=/gi, "className=");
  inner = inner.replace(/xlink:href=/gi, "xlinkHref=");

  inner = inner.replace(/stroke=["'][^"']*["']/gi, 'stroke="currentColor"');

  // Keep fill="none", otherwise normalize to currentColor only if you want filled icons later.
  inner = inner.replace(/fill=["']none["']/gi, 'fill="none"');

  inner = inner.replace(/\s+/g, " ").trim();

  return { viewBox, jsx: inner };
}

function formatJsx(jsx) {
  return jsx
    .replace(/></g, ">\n      <")
    .trim();
}

function buildComponentSource(componentName, viewBox, jsx) {
  const formattedJsx = formatJsx(jsx);

  return `import * as React from "react";
import { IconBase } from "../IconBase";
import type { IconProps } from "../types";

export const ${componentName} = React.forwardRef<SVGSVGElement, IconProps>(
  (props, ref) => {
    return (
      <IconBase ref={ref} {...props} viewBox="${viewBox}">
        ${formattedJsx}
      </IconBase>
    );
  }
);

${componentName}.displayName = "${componentName}";
`;
}

function ensureIconsDir() {
  fs.mkdirSync(ICONS_DIR, { recursive: true });
}

function writeIconFile(componentName, source) {
  ensureIconsDir();
  const filePath = path.join(ICONS_DIR, `${componentName}.tsx`);
  fs.writeFileSync(filePath, source, "utf8");
  return filePath;
}

async function readMultilineSvg() {
  console.log('Paste SVG. Type "/done" on a new line when finished.');
  const lines = [];

  while (true) {
    const line = await rl.question("");

    if (line.trim() === "/done") break;
    if (line.trim() === "/exit") return "/exit";

    lines.push(line);
  }

  return lines.join("\n").trim();
}

async function main() {
  console.log("Webtrix icon generator started.");
  console.log('Type "/exit" at any prompt to stop.\n');

  while (true) {
    const rawName = await rl.question("Icon name: ");

    if (rawName.trim() === "/exit") break;

    if (!rawName.trim()) {
      console.log("Icon name is required.\n");
      continue;
    }

    const svgInput = await readMultilineSvg();

    if (svgInput === "/exit") break;

    if (!svgInput) {
      console.log("SVG input is empty.\n");
      continue;
    }

    try {
      const componentName = normalizeComponentName(rawName);
      const { viewBox, jsx } = normalizeSvgToJsx(svgInput);
      const source = buildComponentSource(componentName, viewBox, jsx);
      const filePath = writeIconFile(componentName, source);

      console.log("\nGenerated successfully:");
      console.log(`Component: ${componentName}`);
      console.log(`File: ${filePath}`);
      console.log(
        `Add this export to src/index.ts:\nexport { ${componentName} } from "./icons/${componentName}";`
      );
      console.log("");
    } catch (error) {
      console.error(`\nFailed: ${error.message}\n`);
    }
  }

  rl.close();
  console.log("Exited icon generator.");
}

main().catch((error) => {
  console.error(error);
  rl.close();
  process.exit(1);
});