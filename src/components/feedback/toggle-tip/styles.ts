import type { ViewStyle } from "react-native";
import { radius, space, stroke } from "../../../assets/tokens/primitives";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { floating } from "../../../libs/infrastructure/shared/overlay/surface";
import type { Side } from "../../../libs/infrastructure/shared/overlay/position";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { ToggleTipSize } from "./IProps";

export const PANEL_SIZE: Record<ToggleTipSize, { borderRadius: number }> = {
  xs: { borderRadius: radius[4] },
  sm: { borderRadius: radius[6] },
  md: { borderRadius: radius[8] },
  lg: { borderRadius: radius[8] },
};

export const CONTENT_SIZE: Record<ToggleTipSize, ViewStyle> = {
  xs: { paddingVertical: space[4], paddingHorizontal: space[8] },
  sm: { paddingVertical: space[6], paddingHorizontal: space[10] },
  md: { paddingVertical: space[8], paddingHorizontal: space[12] },
  lg: { paddingVertical: space[12], paddingHorizontal: space[16] },
};

// Ok, panelin kenarına ortalanmış ve 45 derece döndürülmüş bir karedir; yalnız dışa bakan iki kenarı çizgilidir
const ARROW = space[10];

export const arrowPosition = (side: Side, offset: number): ViewStyle => {
  const along = offset - ARROW / 2 - stroke[1];
  const outside = -ARROW / 2 - stroke[1] / 2;

  return {
    top: { bottom: outside, left: along },
    bottom: { top: outside, left: along },
    left: { right: outside, top: along },
    right: { left: outside, top: along },
  }[side];
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    panel: { ...floating(theme) },
    limit: { maxWidth: space[320] },
    arrow: {
      position: "absolute",
      width: ARROW,
      height: ARROW,
      backgroundColor: theme.color.backgroundFloating,
      borderColor: theme.color.borderSubtle,
      transform: [{ rotate: "45deg" }],
    },
    arrowTop: { borderRightWidth: stroke[1], borderBottomWidth: stroke[1] },
    arrowBottom: { borderLeftWidth: stroke[1], borderTopWidth: stroke[1] },
    arrowLeft: { borderRightWidth: stroke[1], borderTopWidth: stroke[1] },
    arrowRight: { borderLeftWidth: stroke[1], borderBottomWidth: stroke[1] },
  }),
  ...textStyles({
    xs: { ...type(theme, "caption-lg"), color: theme.color.textPrimary },
    sm: { ...type(theme, "caption-lg"), color: theme.color.textPrimary },
    md: { ...type(theme, "body-md"), color: theme.color.textPrimary },
    lg: { ...type(theme, "body-lg"), color: theme.color.textPrimary },
  }),
}));

export default useStyles;
