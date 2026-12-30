import { cubicBezier } from "react-native-reanimated";
import type { CSSAnimationProperties, CSSTransitionProperties } from "react-native-reanimated";
import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { controlSize, duration, ease, iconSize } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

/** `step`, ok alanının genişliği ve her seviyenin girintisidir. */
export const TREE_SIZE = {
  xs: { height: controlSize.xs, gap: space[4], px: space[6], py: space[2], step: space[16], icon: iconSize.xs },
  sm: { height: controlSize.sm, gap: space[6], px: space[6], py: space[4], step: space[20], icon: iconSize.sm },
  md: { height: controlSize.md, gap: space[8], px: space[8], py: space[6], step: space[24], icon: iconSize.sm },
  lg: { height: controlSize.lg, gap: space[8], px: space[12], py: space[8], step: space[28], icon: iconSize.md },
} as const;

export const CHECK_SIZE = { xs: "xs", sm: "xs", md: "sm", lg: "md" } as const;

export const turnTransition: CSSTransitionProperties = {
  transitionProperty: ["transform"],
  transitionDuration: duration[220],
  transitionTimingFunction: cubicBezier(...ease.standard),
};

/** Açılan grubun satırları yerine süzülür. */
export const enterAnimation: CSSAnimationProperties = {
  animationName: {
    from: { opacity: 0, transform: [{ translateY: -space[4] }] },
    to: { opacity: 1, transform: [{ translateY: 0 }] },
  },
  animationDuration: duration[220],
  animationTimingFunction: cubicBezier(...ease.standard),
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { alignSelf: "stretch", gap: space[12] },
    header: { flexDirection: "row", alignItems: "center", gap: space[12] },
    title: { flex: 1 },
    tree: { gap: space[2] },
    row: { flexDirection: "row", alignItems: "center", backgroundColor: theme.color.transparentNeutral0 },
    rowPressed: { backgroundColor: theme.color.transparentNeutral12 },
    expander: { alignItems: "center", justifyContent: "center", borderRadius: radius[4] },
    content: { flex: 1, flexDirection: "row", alignItems: "center", gap: space[8] },
    disabled: { opacity: 0.5 },
    // Satırlar arasındaki boşluğu da doldurur
    guide: {
      position: "absolute",
      top: -space[2],
      bottom: 0,
      width: stroke[1],
      backgroundColor: theme.color.borderDefault,
    },
    message: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: space[8] },
    empty: { alignItems: "center", padding: space[16] },
  }),
  ...textStyles({
    titleText: { ...type(theme, "body-md", "strong"), color: theme.color.textPrimary },
    xs: { ...type(theme, "caption-lg"), color: theme.color.textPrimary },
    sm: { ...type(theme, "body-md"), color: theme.color.textPrimary },
    md: { ...type(theme, "body-md"), color: theme.color.textPrimary },
    lg: { ...type(theme, "body-lg"), color: theme.color.textPrimary },
    text: { flexShrink: 1 },
    secondary: { color: theme.color.textSecondary },
    danger: { color: theme.color.textDanger },
  }),
}));

export default useStyles;
