import type { ScrollViewProps } from "react-native";
import type { Highlighter } from "./highlight";

interface IProps extends Omit<ScrollViewProps, "children"> {
  /** Source to highlight. Takes precedence over `children`. */
  code?: string;
  /** Language key. Built-in: tsx, js, html, json, bash. Extend via `registerHighlighter`. */
  lang?: string;
  /** Per-instance tokenizer. Overrides the registered language highlighter. */
  highlight?: (code: string, lang: string) => ReturnType<Highlighter>;
  children?: string;
}

export default IProps;
