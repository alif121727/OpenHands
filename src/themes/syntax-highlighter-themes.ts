import {
  solarizedlight,
  vs,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import type { ColorThemeKey } from "#/themes/color-themes";

// Paper sets code like a printed listing: reserved words in bold ink,
// literals in the spot red and the status inks, comments faded italic.
const paper: typeof vs = {
  'code[class*="language-"]': {
    ...vs['code[class*="language-"]'],
    color: "#241c17",
  },
  'pre[class*="language-"]': {
    ...vs['pre[class*="language-"]'],
    color: "#241c17",
    backgroundColor: "#f8f0e1",
    border: "1px solid #cabca6",
  },
  comment: { color: "#615448", fontStyle: "italic" },
  prolog: { color: "#615448" },
  doctype: { color: "#615448" },
  cdata: { color: "#615448" },
  punctuation: { color: "#453b33" },
  operator: { color: "#453b33" },
  keyword: { color: "#241c17", fontWeight: "bold" },
  atrule: { color: "#241c17", fontWeight: "bold" },
  tag: { color: "#241c17", fontWeight: "bold" },
  deleted: { color: "#9a2616" },
  string: { color: "#45572f" },
  char: { color: "#45572f" },
  inserted: { color: "#45572f" },
  "attr-value": { color: "#45572f" },
  number: { color: "#9a2616" },
  boolean: { color: "#9a2616" },
  constant: { color: "#9a2616" },
  symbol: { color: "#9a2616" },
  function: { color: "#6a3b56" },
  "class-name": { color: "#6a3b56" },
  builtin: { color: "#6a3b56" },
  selector: { color: "#5b4130" },
  property: { color: "#5b4130" },
  "attr-name": { color: "#5b4130" },
  url: { color: "#9a2616" },
  regex: { color: "#724d16" },
  important: { color: "#724d16", fontWeight: "bold" },
  bold: { fontWeight: "bold" },
  italic: { fontStyle: "italic" },
};

// Emerald Glass Studio sets code in the same ink: mint reserved words, cyan
// calls, amber literals, faded green comments — all on the deepest inset.
const emeraldGlass: typeof vs = {
  'code[class*="language-"]': {
    ...vs['code[class*="language-"]'],
    color: "#E5F0E8",
  },
  'pre[class*="language-"]': {
    ...vs['pre[class*="language-"]'],
    color: "#E5F0E8",
    backgroundColor: "#0B100D",
    border: "1px solid #22332A",
  },
  comment: { color: "#8A9B90", fontStyle: "italic" },
  prolog: { color: "#8A9B90" },
  doctype: { color: "#8A9B90" },
  cdata: { color: "#8A9B90" },
  punctuation: { color: "#A9B9AE" },
  operator: { color: "#A9B9AE" },
  keyword: { color: "#36CFA0", fontWeight: "bold" },
  atrule: { color: "#36CFA0", fontWeight: "bold" },
  tag: { color: "#36CFA0", fontWeight: "bold" },
  deleted: { color: "#EF7777" },
  string: { color: "#9FE0B0" },
  char: { color: "#9FE0B0" },
  inserted: { color: "#43C98C" },
  "attr-value": { color: "#9FE0B0" },
  number: { color: "#E7B75D" },
  boolean: { color: "#E7B75D" },
  constant: { color: "#E7B75D" },
  symbol: { color: "#E7B75D" },
  function: { color: "#7FD8E8" },
  "class-name": { color: "#7FD8E8" },
  builtin: { color: "#55C9DD" },
  selector: { color: "#C0D4C6" },
  property: { color: "#C0D4C6" },
  "attr-name": { color: "#C0D4C6" },
  url: { color: "#7FD8E8" },
  regex: { color: "#E7B75D" },
  important: { color: "#E7B75D", fontWeight: "bold" },
  bold: { fontWeight: "bold" },
  italic: { fontStyle: "italic" },
};

// Exhaustive: adding a Canvas theme requires an explicit syntax palette.
const SYNTAX_THEMES: Record<ColorThemeKey, typeof vs> = {
  "openhands-deepsea": vscDarkPlus,
  "openhands-neutral": vscDarkPlus,
  "openhands-neo": vscDarkPlus,
  "light-plus": vs,
  "solarized-light": solarizedlight,
  paper,
  "emerald-glass-studio": emeraldGlass,
};

export function getSyntaxHighlighterTheme(theme: ColorThemeKey) {
  return SYNTAX_THEMES[theme];
}
