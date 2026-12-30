import { cubicBezier } from "react-native-reanimated";
import type { CSSAnimationProperties, CSSTransitionProperties } from "react-native-reanimated";
import { shadow } from "../../../assets/tokens/effects";
import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { duration, ease, iconSize, size } from "../../../assets/tokens/scale";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { type } from "../../../libs/infrastructure/shared/TYPE";

export const WIDTH = size[360];
/** Yığında her bildirim bir öncekinin bu kadar ilerisindedir. */
export const STEP = space[10];

const enterFrom = (offset: number): CSSAnimationProperties => ({
  animationName: {
    from: { opacity: 0, transform: [{ translateY: offset }] },
    to: { opacity: 1, transform: [{ translateY: 0 }] },
  },
  animationDuration: duration[280],
  animationTimingFunction: cubicBezier(...ease.emphasized),
  animationFillMode: "both",
});

export const enter = { top: enterFrom(-space[16]), bottom: enterFrom(space[20]) };

export const restack: CSSTransitionProperties = {
  transitionProperty: "transform",
  transitionDuration: duration[220],
  transitionTimingFunction: cubicBezier(...ease.emphasized),
};

/** Zaman çizgisi; `elapsed` kadar ilerlemiş başlar. */
export const timeline = (total: number, elapsed: number, paused: boolean): CSSAnimationProperties => ({
  animationName: { from: { width: "100%" }, to: { width: "0%" } },
  animationDuration: total,
  animationDelay: -elapsed,
  animationTimingFunction: "linear",
  animationFillMode: "both",
  animationPlayState: paused ? "paused" : "running",
});

const useStyles = createStyles((theme) => {
  const { color } = theme;

  return {
    icon: {
      information: color.iconInfo,
      success: color.iconSuccess,
      warning: color.iconWarning,
      error: color.iconDanger,
    },
    ...viewStyles({
      root: { position: "absolute", left: 0, right: 0 },
      list: { gap: space[12] },
      stacked: { position: "absolute", left: 0, right: 0 },
      item: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: space[12],
        paddingVertical: space[16],
        paddingLeft: space[16],
        paddingRight: space[12],
        borderWidth: stroke[1],
        borderColor: color.borderSubtle,
        borderRadius: radius[8],
        backgroundColor: color.backgroundFloating,
        boxShadow: shadow.subtle,
        overflow: "hidden",
      },
      status: { width: iconSize.lg, height: iconSize.lg, alignItems: "center", justifyContent: "center" },
      content: { flex: 1, gap: space[4] },
      close: { marginVertical: -space[4] },
      track: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: stroke[3],
        backgroundColor: color.backgroundNeutralWeaker,
      },
      fill: { height: "100%", backgroundColor: color.borderSubtle },
    }),
    ...textStyles({
      title: { ...type(theme, "body-md-strong"), color: color.textPrimary },
      message: { ...type(theme, "body-md"), color: color.textSecondary },
    }),
  };
});

export default useStyles;
