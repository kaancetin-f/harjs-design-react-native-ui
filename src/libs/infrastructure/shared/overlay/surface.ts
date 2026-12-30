import type { ViewStyle } from "react-native";
import { shadow } from "../../../../assets/tokens/effects";
import { radius, stroke } from "../../../../assets/tokens/primitives";
import type { Theme } from "../../../core/application/contexts/theme";

/** Sayfanın üstünde duran panellerin ortak zemini (Figma Canvas/floating). */
export const floating = (theme: Theme): ViewStyle => ({
  backgroundColor: theme.color.backgroundFloating,
  borderWidth: stroke[1],
  borderColor: theme.color.borderSubtle,
  borderRadius: radius[8],
  boxShadow: shadow.default,
});
