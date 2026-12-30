import { cubicBezier } from "react-native-reanimated";
import { radius, space } from "../../../assets/tokens/primitives";
import { duration, ease } from "../../../assets/tokens/scale";
import { fontSize, lineHeight } from "../../../assets/tokens/typography";
import type { Theme } from "../../../libs/core/application/contexts/theme";
import COLOR from "../../../libs/infrastructure/shared/COLOR";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import { createTones as createPaletteTones } from "../../../libs/infrastructure/shared/TONES";
import type { Color, Sizes } from "../../../libs/infrastructure/types";

type ProgressColors = Record<"track" | "fill" | "text" | "onFill", string>;

export const LINE_SIZE: Record<Sizes, number> = {
  xs: space[2],
  sm: space[4],
  md: space[8],
  lg: space[12],
  xl: space[16],
  "2xl": space[20],
};

// Çizgi kalınlığı 36 birimlik çizim alanına göredir
export const CIRCLE_SIZE: Record<Sizes, { box: number; stroke: number; font: number }> = {
  xs: { box: space[32], stroke: space[4], font: fontSize[10] },
  sm: { box: space[40], stroke: space[4], font: fontSize[10] },
  md: { box: space[56], stroke: space[6], font: fontSize[12] },
  lg: { box: space[64], stroke: space[6], font: fontSize[14] },
  xl: { box: space[80], stroke: space[8], font: fontSize[14] },
  "2xl": { box: space[120], stroke: space[8], font: fontSize[18] },
};

const createColors = (theme: Theme): Record<Color, ProgressColors> => {
  const { color } = theme;
  const tones = createPaletteTones(theme);
  const colors = Object.fromEntries(
    Object.entries(tones).map(([name, tone]) => [
      name,
      { track: tone.weak, fill: tone.solid, text: tone.text, onFill: tone.onSolid },
    ]),
  ) as Record<Color, ProgressColors>;

  return {
    ...colors,
    gray: { ...colors.gray, text: color.textPrimary },
    white: {
      track: color.transparentNeutral12,
      fill: color.backgroundDefault,
      text: color.textPrimary,
      onFill: color.textPrimary,
    },
  };
};

export const fillTransition = {
  transitionProperty: "width",
  transitionDuration: duration[240],
  transitionTimingFunction: cubicBezier(...ease.emphasized),
} as const;

export const shine = {
  animationName: {
    from: { transform: [{ translateX: "-130%" }] },
    to: { transform: [{ translateX: "240%" }] },
  },
  animationDuration: duration[2400],
  animationTimingFunction: "ease-in-out",
  animationIterationCount: "infinite",
} as const;

const useStyles = createStyles((theme) => {
  const highlight = COLOR.Alpha(theme.color.textOnDark, 50);
  const clear = COLOR.Alpha(theme.color.textOnDark, 0);

  return {
    colors: createColors(theme),
    ...viewStyles({
      line: { width: "100%", borderRadius: radius.full },
      labelled: { marginTop: space[24] },
      fill: { position: "absolute", top: 0, bottom: 0, left: 0, borderRadius: radius.full },
      clip: { flex: 1, borderRadius: radius.full, overflow: "hidden" },
      shine: {
        width: "46%",
        height: "100%",
        backgroundImage: `linear-gradient(90deg, ${clear}, ${highlight}, ${clear})`,
      },
      label: {
        position: "absolute",
        top: -space[20],
        right: 0,
        paddingHorizontal: space[6],
        borderRadius: radius.full,
      },
      labelIdle: { right: undefined, left: 0 },
      circle: { alignItems: "center", justifyContent: "center" },
      ring: { position: "absolute", transform: [{ rotate: "-90deg" }] },
    }),
    ...textStyles({
      text: { ...theme.font("interface", "strong"), fontSize: fontSize[12], lineHeight: lineHeight[16] },
    }),
  };
});

export default useStyles;
