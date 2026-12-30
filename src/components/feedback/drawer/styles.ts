import { cubicBezier } from "react-native-reanimated";
import type { DimensionValue } from "react-native";
import { shadow } from "../../../assets/tokens/effects";
import { radius, space } from "../../../assets/tokens/primitives";
import { duration, ease, size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { DrawerSizes } from "../../../libs/infrastructure/types";

export const DRAWER_WIDTH: Record<DrawerSizes, DimensionValue> = {
  xs: space[320],
  sm: size[384],
  md: size[512],
  lg: size[640],
  xl: size[896],
  "2xl": size[1200],
  "3xl": "80%",
  "4xl": "85%",
  "5xl": "90%",
  "6xl": "95%",
  full: "100%",
};

export const motion = {
  transitionProperty: "transform" as const,
  transitionDuration: duration[260],
  transitionTimingFunction: cubicBezier(...ease.emphasized),
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    left: { position: "absolute", top: 0, bottom: 0, left: 0, maxWidth: "100%" },
    right: { position: "absolute", top: 0, bottom: 0, right: 0, maxWidth: "100%" },
    bottom: { flex: 1, justifyContent: "flex-end" },
    slide: { flexShrink: 1, width: "100%" },
    fill: { flexGrow: 1 },
    panel: { flexShrink: 1, backgroundColor: theme.color.backgroundFloating, boxShadow: shadow.default },
    handle: {
      alignSelf: "center",
      width: space[36],
      height: space[4],
      marginTop: space[8],
      borderRadius: radius.full,
      backgroundColor: theme.color.borderDefault,
    },
    header: { flexDirection: "row", alignItems: "flex-start", gap: space[16], padding: space[20] },
    headerBelowHandle: { paddingTop: space[12] },
    bare: { position: "absolute", top: space[12], right: space[12], zIndex: 1 },
    scroll: { flexShrink: 1, flexGrow: 0 },
    content: { paddingHorizontal: space[20], paddingBottom: space[20] },
    untitled: { paddingTop: space[20] },
    free: { flexGrow: 1, flexShrink: 1 },
  }),
  ...textStyles({
    title: { ...type(theme, "subtitle-md"), flex: 1, color: theme.color.textPrimary },
    text: { ...type(theme, "body-md"), color: theme.color.textPrimary },
  }),
}));

export default useStyles;
