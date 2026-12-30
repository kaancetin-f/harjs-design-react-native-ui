import type { TextStyle, ViewStyle } from "react-native";
import { palette, radius, stroke } from "../../../../assets/tokens/primitives";
import { fontSize, letterSpacing, lineHeight } from "../../../../assets/tokens/typography";
import type { Theme } from "../../../../libs/core/application/contexts/theme";
import COLOR from "../../../../libs/infrastructure/shared/COLOR";
import { viewStyles } from "../../../../libs/infrastructure/shared/createStyles";
import type { Sizes } from "../../../../libs/infrastructure/types";
import { isAccent, isNeutral } from "../colors";
import type { NeutralTone } from "../colors";
import { tracking } from "../helpers";

type Tint = { border: string; background: string; text: string };

/** Boşluklar web'de em ile yazılır; burada aynı oran font boyutuyla çarpılır. */
const kbd = (size: keyof typeof fontSize, line: keyof typeof lineHeight): { root: ViewStyle; text: TextStyle } => ({
  root: {
    minWidth: fontSize[size] * 1.5,
    paddingVertical: fontSize[size] * 0.12,
    paddingHorizontal: fontSize[size] * 0.4,
  },
  text: {
    fontSize: fontSize[size],
    lineHeight: lineHeight[line],
    letterSpacing: tracking(fontSize[size], letterSpacing[2]),
  },
});

export const KBD_SIZE: Record<Sizes, ReturnType<typeof kbd>> = {
  xs: kbd(10, 12),
  sm: kbd(12, "14-4"),
  md: kbd(13, "15-6"),
  lg: kbd(14, "16-8"),
  xl: kbd(16, "19-2"),
  "2xl": kbd(18, "21-6"),
};

/** Tuş zemini, çerçevesi ve metni (React paketindeki kbd.css). */
export const kbdTint = (color: string, { color: tokens, pick }: Theme): Tint => {
  const base = tokens.backgroundNeutralWeakest;
  const neutral: Tint = { border: tokens.borderDefault, background: base, text: tokens.textPrimary };

  if (isAccent(color))
    return {
      border: palette[`${color}-400`],
      background: COLOR.Overlay(COLOR.Alpha(palette[`${color}-500`], 10), base),
      text: pick(palette[`${color}-700`], palette[`${color}-300`]),
    };
  if (!isNeutral(color)) return { ...neutral, border: color };

  const onSolid = pick(palette["gray-50"], palette["gray-950"]);
  const tints: Record<NeutralTone, Tint> = {
    primary: {
      border: tokens.borderBrand,
      background: COLOR.Overlay(tokens.transparentBrand12, base),
      text: tokens.textBrand,
    },
    gray: neutral,
    white: { ...neutral, background: tokens.backgroundFloating },
    "gray-50": { ...neutral, border: tokens.borderSubtle },
    "gray-100": { ...neutral, border: tokens.borderSubtle, background: tokens.backgroundSubtle },
    "gray-200": { ...neutral, background: tokens.backgroundSurface },
    "gray-300": { ...neutral, border: tokens.borderStrong, background: tokens.backgroundElevated },
    "gray-400": { border: tokens.borderStrong, background: tokens.backgroundNeutralWeak, text: onSolid },
    "gray-500": { border: tokens.borderStrong, background: palette["gray-500"], text: onSolid },
    "gray-600": {
      border: pick(palette["gray-700"], palette["gray-300"]),
      background: palette["gray-600"],
      text: onSolid,
    },
    "gray-700": {
      border: pick(palette["gray-800"], palette["gray-200"]),
      background: tokens.backgroundNeutralDefault,
      text: onSolid,
    },
    "gray-800": {
      border: pick(palette["gray-900"], palette["gray-100"]),
      background: tokens.backgroundNeutralDefault,
      text: onSolid,
    },
    "gray-900": {
      border: pick(palette["gray-900"], palette["gray-100"]),
      background: tokens.backgroundNeutralStrong,
      text: onSolid,
    },
  };
  return tints[color];
};

export const styles = viewStyles({
  // Web'deki 1px'lik alt gölge yerine alt çerçeve kalınlaştırılır; iki platformda aynı görünür
  root: {
    alignSelf: "flex-start",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: stroke[1],
    borderBottomWidth: stroke[2],
    borderRadius: radius[4],
  },
});
