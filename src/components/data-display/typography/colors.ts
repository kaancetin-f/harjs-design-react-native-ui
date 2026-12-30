import { palette } from "../../../assets/tokens/primitives";
import type { Theme } from "../../../libs/core/application/contexts/theme";
import type { GrayColorScale, PaletteHue, ParagraphColors } from "../../../libs/infrastructure/types";

export type AccentHue = PaletteHue | "red";
/** Tek bir ton çizelgesi olmayan, temaya göre eşlenen renkler. */
export type NeutralTone = Exclude<ParagraphColors, AccentHue>;

const ACCENT_HUES: readonly AccentHue[] = [
  "blue",
  "purple",
  "pink",
  "red",
  "orange",
  "yellow",
  "green",
  "teal",
  "cyan",
];
const GRAY_SCALE: readonly GrayColorScale[] = [
  "gray-50",
  "gray-100",
  "gray-200",
  "gray-300",
  "gray-400",
  "gray-500",
  "gray-600",
  "gray-700",
  "gray-800",
  "gray-900",
];

export const isAccent = (color: string): color is AccentHue => (ACCENT_HUES as readonly string[]).includes(color);

/** `primary` web'de Title ve Paragraph için karşılıksızdır; burada Text/brand kullanılır. */
export const isNeutral = (color: string): color is NeutralTone =>
  ["primary", "gray", "white", ...GRAY_SCALE].includes(color);

/** Title ve Paragraph metin rengi. Token olmayan değer (ör. "#123456") olduğu gibi kullanılır. */
export const textColor = (color: string | undefined, { color: tokens, pick }: Theme): string => {
  if (color === undefined) return tokens.textPrimary;
  if (isAccent(color)) return palette[`${color}-500`];

  const neutrals: Record<NeutralTone, string> = {
    primary: tokens.textBrand,
    gray: tokens.textTertiary,
    white: palette.white,
    "gray-50": pick(palette["gray-50"], palette["gray-950"]),
    "gray-100": pick(palette["gray-100"], palette["gray-900"]),
    "gray-200": pick(palette["gray-200"], palette["gray-800"]),
    "gray-300": tokens.textDisabled,
    "gray-400": tokens.textDisabled,
    "gray-500": tokens.textTertiary,
    "gray-600": tokens.textSecondary,
    "gray-700": tokens.textSecondary,
    "gray-800": tokens.textPrimary,
    "gray-900": tokens.textPrimary,
  };
  return isNeutral(color) ? neutrals[color] : color;
};
