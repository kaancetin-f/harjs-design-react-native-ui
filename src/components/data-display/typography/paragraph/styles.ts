import type { TextStyle } from "react-native";
import { fontSize, letterSpacing, lineHeight } from "../../../../assets/tokens/typography";
import type { Sizes } from "../../../../libs/infrastructure/types";
import { tracking } from "../helpers";

const body = (size: keyof typeof fontSize, line: keyof typeof lineHeight): TextStyle => ({
  fontSize: fontSize[size],
  lineHeight: lineHeight[line],
  letterSpacing: tracking(fontSize[size], letterSpacing["minus-1"]),
});

/** Paragraph ve Blockquote aynı metin ölçülerini kullanır. */
export const PARAGRAPH_SIZE: Record<Sizes, TextStyle> = {
  xs: body(12, 16),
  sm: body(14, 20),
  md: body(16, 24),
  lg: body(18, 28),
  xl: body(20, 30),
  "2xl": body(24, 36),
};
