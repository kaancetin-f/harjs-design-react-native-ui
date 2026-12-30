import type { ViewStyle } from "react-native";
import { palette, radius, space, stroke } from "../../../assets/tokens/primitives";
import { lineHeight } from "../../../assets/tokens/typography";
import COLOR from "../../../libs/infrastructure/shared/COLOR";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { PaperElevation } from "./IProps";

/** [y, bulanıklık, yayılma, siyahın yüzdesi]; ilk katman yakın, ikincisi uzak gölgedir. */
type Layer = [y: number, blur: number, spread: number, alpha: number];

const elevation = (...layers: Layer[]): ViewStyle["boxShadow"] =>
  layers.map(([offsetY, blurRadius, spreadDistance, alpha]) => ({
    offsetX: 0,
    offsetY,
    blurRadius,
    spreadDistance,
    color: COLOR.Alpha(palette.black, alpha),
  }));

export const PAPER_ELEVATION: Record<PaperElevation, ViewStyle["boxShadow"]> = {
  0: undefined,
  1: elevation([stroke[1], space[2], 0, 6], [stroke[1], stroke[3], 0, 8]),
  2: elevation([stroke[1], space[2], 0, 7], [stroke[3], space[6], -stroke[1], 12]),
  3: elevation([stroke[1], stroke[3], 0, 8], [stroke[4], space[8], -stroke[1], 14]),
  4: elevation([space[2], stroke[4], 0, 8], [space[6], space[12], -space[2], 16]),
  6: elevation([stroke[3], space[6], 0, 9], [space[8], space[16], -space[2], 18]),
  8: elevation([stroke[4], space[8], 0, 10], [space[12], space[24], -stroke[3], 20]),
  12: elevation([space[6], space[12], 0, 11], [space[16], space[32], -stroke[4], 22]),
  16: elevation([space[8], space[16], 0, 12], [space[20], space[40], -space[6], 24]),
  24: elevation([space[12], space[24], 0, 14], [space[28], space[56], -space[8], 28]),
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: {
      padding: space[16],
      borderWidth: stroke[1],
      borderColor: theme.color.borderSubtle,
      borderRadius: radius[12],
      backgroundColor: theme.color.backgroundFloating,
    },
    header: { flexDirection: "row", alignItems: "center", gap: space[12] },
    actions: { flexDirection: "row", alignItems: "center", gap: space[8], marginLeft: "auto" },
    divided: {
      marginTop: space[16],
      paddingTop: space[16],
      borderTopWidth: stroke[1],
      borderTopColor: theme.color.borderSubtle,
    },
  }),
  ...textStyles({
    title: {
      ...type(theme, "subtitle-md"),
      flexShrink: 1,
      lineHeight: lineHeight[24],
      color: theme.color.textPrimary,
    },
    content: { ...type(theme, "body-md"), color: theme.color.textTertiary },
  }),
}));

export default useStyles;
