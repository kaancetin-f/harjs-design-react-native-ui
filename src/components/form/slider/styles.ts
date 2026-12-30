import { shadow } from "../../../assets/tokens/effects";
import { opacity, palette, radius, space, stroke } from "../../../assets/tokens/primitives";
import { size } from "../../../assets/tokens/scale";
import { fontSize, letterSpacing, lineHeight } from "../../../assets/tokens/typography";
import type { Theme } from "../../../libs/core/application/contexts/theme";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import type { Tone } from "../../../libs/infrastructure/shared/TONES";
import { type } from "../../../libs/infrastructure/shared/TYPE";
import type { Color, Variants } from "../../../libs/infrastructure/types";
import type { SliderSize } from "./Props";

const slider = (
  thumb: keyof typeof space,
  track: keyof typeof space,
  font: keyof typeof fontSize,
  line: keyof typeof lineHeight,
  mark: "caption-lg" | "body-md",
) => ({
  thumb: space[thumb],
  track: space[track],
  text: {
    fontSize: fontSize[font],
    lineHeight: lineHeight[line],
    letterSpacing: fontSize[font] * letterSpacing["minus-1"],
  },
  mark,
});

export const SLIDER_SIZE: Record<SliderSize, ReturnType<typeof slider>> = {
  sm: slider(16, 6, 13, 20, "caption-lg"),
  md: slider(20, 8, 14, 20, "caption-lg"),
  lg: slider(24, 10, 16, 24, "body-md"),
};

/** Tutamağın içindeki ikonun oranı. */
export const ICON_RATIO = 0.75;
/** Yatay etiketlerin ve değer balonunun ortalandığı kutunun genişliği. */
export const LABEL_BOX = size[96];

/** Dolu kısım, ray ve tutamağın rengi (React paketindeki color.template.css). */
export const sliderColors = (color: Color, variant: Variants, tone: Tone, active: boolean, theme: Theme) => {
  const white = color === "white";
  const solid = white ? theme.color.backgroundControlIndicator : tone.solid;
  const filled = variant === "filled";

  return {
    range: solid,
    mark: white ? palette["gray-900"] : tone.onSolid,
    track: filled ? tone.a12 : theme.color.backgroundSurface,
    halo: tone.a12,
    thumb: filled ? (active && !white ? tone.solidPressed : solid) : theme.color.backgroundControlIndicator,
    border: filled ? "transparent" : white ? theme.color.borderDefault : solid,
    icon: white ? palette["gray-900"] : filled ? tone.onSolid : solid,
  };
};

export const haloShadow = (color: string) => `${shadow.subtle}, 0px 0px 0px ${space[4]}px ${color}`;

const useStyles = createStyles((theme) => ({
  ...viewStyles({
    root: { gap: space[8], alignSelf: "stretch" },
    rootVertical: { alignSelf: "flex-start", height: size[200] },
    header: { flexDirection: "row", alignItems: "baseline", gap: space[8] },
    headerVertical: { flexDirection: "column", alignItems: "center", gap: space[4] },
    body: { gap: space[4] },
    bodyVertical: { flex: 1, flexDirection: "row", alignSelf: "center", gap: space[8] },
    disabled: { opacity: opacity.disabled },
    track: { position: "absolute" },
    rail: { position: "absolute" },
    mark: {
      position: "absolute",
      width: space[4],
      height: space[4],
      borderRadius: radius.full,
      backgroundColor: theme.color.iconTertiary,
    },
    thumb: {
      position: "absolute",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: stroke[2],
      boxShadow: shadow.subtle,
    },
    thumbActive: { zIndex: 1 },
    label: { position: "absolute", top: 0, width: LABEL_BOX, marginStart: -LABEL_BOX / 2, alignItems: "center" },
    labelVertical: { height: 0, justifyContent: "center", overflow: "visible" },
    labelsVertical: { justifyContent: "flex-end" },
    bubbleBox: { position: "absolute", alignItems: "center" },
    bubble: {
      paddingVertical: space[4],
      paddingHorizontal: space[8],
      borderRadius: radius[4],
      backgroundColor: theme.color.backgroundInverse,
      boxShadow: shadow.default,
    },
  }),
  ...textStyles({
    title: { flexShrink: 1, color: theme.color.textPrimary, ...theme.font("interface", "medium") },
    value: {
      marginStart: "auto",
      color: theme.color.textSecondary,
      fontVariant: ["tabular-nums"],
      ...theme.font("interface", "default"),
    },
    valueVertical: { marginStart: 0 },
    disabledText: { color: theme.color.textDisabled },
    // Sıfır yükseklikli etiket kutusunda metin küçülmesin
    markText: { flexShrink: 0 },
    bubbleText: { ...type(theme, "caption-lg"), color: theme.color.textInverse },
  }),
  markType: textStyles({
    "caption-lg": { ...type(theme, "caption-lg"), color: theme.color.textSecondary },
    "body-md": { ...type(theme, "body-md"), color: theme.color.textSecondary },
  }),
}));

export default useStyles;
