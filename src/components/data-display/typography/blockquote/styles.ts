import { palette, radius, space, stroke } from "../../../../assets/tokens/primitives";
import { fontSize, letterSpacing, lineHeight } from "../../../../assets/tokens/typography";
import type { Theme } from "../../../../libs/core/application/contexts/theme";
import COLOR from "../../../../libs/infrastructure/shared/COLOR";
import createStyles, { textStyles, viewStyles } from "../../../../libs/infrastructure/shared/createStyles";
import { isAccent, isNeutral } from "../colors";
import type { NeutralTone } from "../colors";
import { tracking } from "../helpers";

type Tint = { border: string; background: string };

/** Sol çizgi ve yumuşak zemin (React paketindeki blockquote.css). */
export const blockquoteTint = (color: string, { color: tokens, pick }: Theme): Tint => {
  const neutral: Tint = { border: tokens.borderDefault, background: COLOR.Alpha(tokens.backgroundSurface, 55) };

  if (isAccent(color)) return { border: palette[`${color}-500`], background: COLOR.Alpha(palette[`${color}-500`], 8) };
  if (!isNeutral(color)) return { ...neutral, border: color };

  const tints: Record<NeutralTone, Tint> = {
    primary: { border: tokens.borderBrand, background: tokens.transparentBrand8 },
    gray: neutral,
    white: { border: tokens.borderDefault, background: COLOR.Alpha(palette.white, 6) },
    "gray-50": { border: tokens.borderSubtle, background: COLOR.Alpha(tokens.backgroundNeutralWeakest, 55) },
    "gray-100": { border: tokens.borderSubtle, background: COLOR.Alpha(tokens.backgroundSubtle, 55) },
    "gray-200": { border: tokens.borderSubtle, background: COLOR.Alpha(tokens.backgroundSurface, 55) },
    "gray-300": { border: tokens.borderDefault, background: COLOR.Alpha(tokens.backgroundElevated, 18) },
    "gray-400": { border: tokens.borderStrong, background: COLOR.Alpha(tokens.backgroundNeutralWeak, 12) },
    "gray-500": { border: tokens.borderStrong, background: COLOR.Alpha(palette["gray-500"], 10) },
    "gray-600": { border: tokens.borderStrong, background: COLOR.Alpha(palette["gray-600"], 10) },
    "gray-700": {
      border: pick(palette["gray-700"], palette["gray-300"]),
      background: COLOR.Alpha(tokens.backgroundNeutralDefault, 10),
    },
    "gray-800": {
      border: pick(palette["gray-800"], palette["gray-200"]),
      background: COLOR.Alpha(tokens.backgroundNeutralDefault, 8),
    },
    "gray-900": {
      border: pick(palette["gray-900"], palette["gray-100"]),
      background: COLOR.Alpha(tokens.backgroundNeutralStrong, 8),
    },
  };
  return tints[color];
};

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: {
      gap: space[8],
      paddingVertical: space[12],
      paddingHorizontal: space[16],
      borderLeftWidth: stroke[3],
      borderTopRightRadius: radius[6],
      borderBottomRightRadius: radius[6],
    },
  }),
  ...textStyles({
    quote: { color: theme.color.textPrimary, fontStyle: "italic" },
    cite: {
      ...theme.font("interface", "medium"),
      color: theme.color.textTertiary,
      fontSize: fontSize[13],
      lineHeight: lineHeight[16],
      letterSpacing: tracking(fontSize[13], letterSpacing[0]),
    },
  }),
}));

export default useStyles;
