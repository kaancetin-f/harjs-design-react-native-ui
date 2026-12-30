import type { TextStyle } from "react-native";
import { fontSize, letterSpacing, lineHeight } from "../../../../assets/tokens/typography";
import type { fontWeight } from "../../../../assets/tokens/primitives";
import type { Sizes } from "../../../../libs/infrastructure/types";
import { tracking } from "../helpers";

type TitleSize = { weight: keyof typeof fontWeight; text: TextStyle };

const title = (
  weight: TitleSize["weight"],
  size: keyof typeof fontSize,
  line: keyof typeof lineHeight,
  spacing: keyof typeof letterSpacing,
): TitleSize => ({
  weight,
  text: {
    fontSize: fontSize[size],
    lineHeight: lineHeight[line],
    letterSpacing: tracking(fontSize[size], letterSpacing[spacing]),
  },
});

export const TITLE_SIZE: Record<Sizes, TitleSize> = {
  xs: title("medium", 12, 16, 2),
  sm: title("strong", 14, 20, "minus-1"),
  md: title("strong", 16, 24, "minus-1"),
  lg: title("strong", 20, 28, "minus-2"),
  xl: title("strong", 24, 32, "minus-3"),
  "2xl": title("stronger", 32, 40, "minus-3"),
};
