import { opacity, radius, space, stroke } from "../../../assets/tokens/primitives";
import { duration, iconSize } from "../../../assets/tokens/scale";
import { fontSize, lineHeight } from "../../../assets/tokens/typography";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { Sizes } from "../../../libs/infrastructure/types";

type BadgeSize = Record<
  "mark" | "markPadding" | "dot" | "token" | "tokenPadding" | "tokenGap" | "labelGap",
  number
> &
  Record<"font" | "label", { fontSize: number; lineHeight: number }>;

const SMALL: BadgeSize = {
  mark: space[16],
  markPadding: space[4],
  dot: space[6],
  token: space[16],
  tokenPadding: space[6],
  tokenGap: space[4],
  font: { fontSize: fontSize[10], lineHeight: lineHeight[12] },
  label: { fontSize: fontSize[12], lineHeight: lineHeight[16] },
  labelGap: space[6],
};
const MEDIUM: BadgeSize = {
  mark: space[20],
  markPadding: space[6],
  dot: space[8],
  token: space[20],
  tokenPadding: space[8],
  tokenGap: space[4],
  font: { fontSize: fontSize[12], lineHeight: lineHeight[16] },
  label: { fontSize: fontSize[14], lineHeight: lineHeight[20] },
  labelGap: space[8],
};
const LARGE: BadgeSize = {
  mark: space[24],
  markPadding: space[8],
  dot: space[10],
  token: space[24],
  tokenPadding: space[10],
  tokenGap: space[6],
  font: { fontSize: fontSize[12], lineHeight: lineHeight[16] },
  label: { fontSize: fontSize[16], lineHeight: lineHeight[24] },
  labelGap: space[8],
};

export const BADGE_SIZE: Record<Sizes, BadgeSize> = {
  xs: SMALL,
  sm: SMALL,
  md: MEDIUM,
  lg: LARGE,
  xl: LARGE,
  "2xl": LARGE,
};

export const BADGE_ICON = iconSize.xs;

/** Bilgi durumundaki noktadan yayılan halka. */
export const pulse = {
  animationName: {
    from: { opacity: 0.55, transform: [{ scale: 1 }] },
    "70%": { opacity: 0, transform: [{ scale: 2.5 }] },
    to: { opacity: 0, transform: [{ scale: 2.5 }] },
  },
  animationDuration: duration[1400],
  animationIterationCount: "infinite",
  animationTimingFunction: "ease-out",
} as const;

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    host: { alignSelf: "flex-start" },
    // Yüzdeyle ötelenen işaret, ölçüsü ne olursa olsun köşeye ortalanır
    overlay: { position: "absolute", top: 0, right: 0, zIndex: 1 },
    mark: {
      alignItems: "center",
      justifyContent: "center",
      borderWidth: stroke[2],
      borderColor: theme.color.backgroundDefault,
      borderRadius: radius.full,
    },
    plain: { borderColor: "transparent" },
    pulse: { position: "absolute", borderRadius: radius.full },
    status: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start" },
    token: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "flex-start",
      overflow: "hidden",
      borderWidth: stroke[1],
    },
    dashed: { borderStyle: "dashed" },
    disabled: { opacity: opacity.disabled },
    ribbonHost: { width: "100%" },
    ribbon: {
      position: "absolute",
      top: space[8],
      zIndex: 1,
      height: space[20],
      justifyContent: "center",
      paddingHorizontal: space[8],
      borderRadius: radius[2],
    },
    ribbonEnd: { right: -space[8], borderBottomRightRadius: 0 },
    ribbonStart: { left: -space[8], borderBottomLeftRadius: 0 },
    // Kurdelenin kartın arkasına dönen köşesi
    fold: {
      position: "absolute",
      top: space[28],
      width: 0,
      height: 0,
      borderTopWidth: space[8],
      borderLeftColor: "transparent",
      borderRightColor: "transparent",
    },
    foldEnd: { right: -space[8], borderRightWidth: space[8] },
    foldStart: { left: -space[8], borderLeftWidth: space[8] },
  }),
  ...textStyles({
    count: type(theme, "caption-lg-strong"),
    label: { ...type(theme, "body-md"), flexShrink: 1, color: theme.color.textPrimary },
  }),
}));

export default useStyles;
