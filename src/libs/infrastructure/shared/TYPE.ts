import type { TextStyle } from "react-native";
import type { fontWeight } from "../../../assets/tokens/primitives";
import { textStyles } from "../../../assets/tokens/typography";
import type { Theme } from "../../core/application/contexts/theme";
import type { FontWeight } from "../types";

/** Figma text style'ını uygulamanın fontuyla birlikte verir: type(theme, "body-md", "strong"). */
export const type = (
  theme: Theme,
  name: keyof typeof textStyles,
  weight?: FontWeight | keyof typeof fontWeight,
): TextStyle => {
  const { family, weight: defaultWeight, fontSize, lineHeight, letterSpacing } = textStyles[name];

  return {
    fontSize,
    lineHeight,
    letterSpacing,
    ...theme.font(family === "code" ? "code" : "interface", weight ?? defaultWeight),
  };
};
