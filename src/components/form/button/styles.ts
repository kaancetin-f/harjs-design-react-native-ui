import { cubicBezier } from "react-native-reanimated";
import { opacity, palette, radius, space, stroke } from "../../../assets/tokens/primitives";
import { controlSize, duration, ease, iconSize } from "../../../assets/tokens/scale";
import { fontSize, letterSpacing, lineHeight } from "../../../assets/tokens/typography";
import type { Theme } from "../../../libs/core/application/contexts/theme";
import COLOR from "../../../libs/infrastructure/shared/COLOR";
import createStyles, { textStyles, viewStyles } from "../../../libs/infrastructure/shared/createStyles";
import type { Color, PaletteHue, Sizes } from "../../../libs/infrastructure/types";
import type { ButtonRole, ButtonTones } from "./helpers";

// Figma: sm 28 / md 36 / lg 44. xs, xl, 2xl aynı orantıyla devam eder.
export const BUTTON_SIZE = {
  xs: {
    height: controlSize.xs,
    px: space[8],
    gap: space[4],
    font: fontSize[12],
    line: lineHeight[16],
    icon: iconSize.xs,
  },
  sm: {
    height: controlSize.sm,
    px: space[12],
    gap: space[6],
    font: fontSize[12],
    line: lineHeight[16],
    icon: iconSize.sm,
  },
  md: {
    height: controlSize.md,
    px: space[16],
    gap: space[8],
    font: fontSize[14],
    line: lineHeight[20],
    icon: iconSize.md,
  },
  lg: {
    height: controlSize.lg,
    px: space[20],
    gap: space[10],
    font: fontSize[16],
    line: lineHeight[22],
    icon: iconSize.lg,
  },
  xl: {
    height: controlSize.xl,
    px: space[24],
    gap: space[12],
    font: fontSize[16],
    line: lineHeight[24],
    icon: iconSize.lg,
  },
  "2xl": {
    height: controlSize["2xl"],
    px: space[28],
    gap: space[12],
    font: fontSize[18],
    line: lineHeight[26],
    icon: iconSize.xl,
  },
} satisfies Record<Sizes, unknown>;

const withPressedSurface = (role: Omit<ButtonRole, "subtlePressed">): ButtonRole => ({
  ...role,
  subtlePressed: COLOR.Overlay(role.a12, role.subtle),
});

/** Figma rol zinciri olmayan renkler primitive tonları doğrudan kullanır (css-cjs-shared.cjs -> paletteRole). */
const paletteRole = (hue: PaletteHue, theme: Theme) => {
  const tone = theme.pick(palette[`${hue}-700`], palette[`${hue}-400`]);

  return withPressedSurface({
    solid: palette[`${hue}-600`],
    solidPressed: palette[`${hue}-800`],
    tone,
    border: tone,
    a0: COLOR.Alpha(palette[`${hue}-500`], 0),
    a12: COLOR.Alpha(palette[`${hue}-500`], 12),
    subtle: theme.pick(palette[`${hue}-50`], palette[`${hue}-950`]),
    subtleText: tone,
  });
};

const createRoles = (theme: Theme): Record<Color, ButtonRole> => {
  const { color } = theme;
  const neutral = {
    solid: color.backgroundNeutralDefault,
    solidPressed: color.backgroundNeutralStronger,
    tone: color.textPrimary,
    border: color.borderSubtle,
    a0: color.transparentNeutral0,
    a12: color.transparentNeutral12,
    subtle: color.backgroundNeutralWeaker,
    subtleText: color.textSecondary,
  };

  return {
    primary: withPressedSurface({
      solid: color.backgroundBrandDefault,
      solidPressed: color.backgroundBrandStronger,
      tone: color.textBrand,
      border: color.borderBrand,
      a0: color.transparentBrand0,
      a12: color.transparentBrand12,
      subtle: color.backgroundBrandWeakest,
      subtleText: color.textBrand,
    }),
    red: withPressedSurface({
      solid: color.backgroundDangerDefault,
      solidPressed: color.backgroundDangerStronger,
      tone: color.textDanger,
      border: color.borderDanger,
      a0: color.transparentDanger0,
      a12: color.transparentDanger12,
      subtle: color.backgroundDangerWeakest,
      subtleText: color.textDanger,
    }),
    gray: withPressedSurface(neutral),
    // Açık yüzey üstündeki beyaz buton: canvas zemin, nötr etkileşim katmanları.
    white: withPressedSurface({
      ...neutral,
      solid: color.backgroundDefault,
      solidPressed: color.backgroundNeutralWeaker,
      onSolid: color.textPrimary,
      border: color.borderDefault,
      subtle: color.backgroundDefault,
      subtleText: color.textPrimary,
    }),
    blue: paletteRole("blue", theme),
    purple: paletteRole("purple", theme),
    pink: paletteRole("pink", theme),
    orange: paletteRole("orange", theme),
    yellow: paletteRole("yellow", theme),
    green: paletteRole("green", theme),
    teal: paletteRole("teal", theme),
    cyan: paletteRole("cyan", theme),
  };
};

const useStyles = createStyles((theme) => ({
  roles: createRoles(theme),
  tones: {
    onSolid: theme.color.textOnDark,
    borderSubtle: theme.color.borderSubtle,
    iconPrimary: theme.color.iconPrimary,
    iconSecondary: theme.color.iconSecondary,
  } satisfies ButtonTones,
  // Caner: renk değişimi anlık, basılıyken 160ms içinde 0.97'ye küçülür
  motion: {
    transitionProperty: "transform",
    transitionDuration: duration[160],
    transitionTimingFunction: cubicBezier(...ease.emphasized),
  } as const,
  ...viewStyles({
    root: { flexDirection: "row", alignItems: "center", justifyContent: "center", borderWidth: stroke[1] },
    dashed: { borderStyle: "dashed" },
    // Yükleniyor durumu soluklaşmaz; yalnız disabled soluklaşır
    disabled: { opacity: opacity.disabled },
    fullWidth: { width: "100%" },
    alignLeft: { justifyContent: "flex-start" },
    alignRight: { justifyContent: "flex-end" },
    iconOnly: { aspectRatio: 1, paddingHorizontal: space[0] },
    circle: { borderRadius: radius.full },
    absolute: { position: "absolute" },
    resting: { transform: [{ scale: 1 }] },
    pressed: { transform: [{ scale: 0.97 }] },
  }),
  ...textStyles({
    label: { flexShrink: 1, ...theme.font("interface", "strong") },
  }),
}));

/** Harf aralığı Figma'da font boyutunun oranıdır. */
export const labelTracking = (size: number) => size * letterSpacing["minus-1"];

export default useStyles;
