import { palette } from "../../../assets/tokens/primitives";
import type { Theme } from "../../core/application/contexts/theme";
import type { Color, PaletteHue, Status } from "../types";
import COLOR from "./COLOR";
import createStyles from "./createStyles";

/** Bir rengin bileşenlerde kullanılan tonları (React paketindeki css.cjs rol zinciri). */
export type Tone = {
  solid: string;
  solidPressed: string;
  onSolid: string;
  weak: string;
  soft: string;
  line: string;
  text: string;
  icon: string;
  a12: string;
};

const paletteTone = (hue: PaletteHue, { color, pick }: Theme): Tone => {
  const tone = pick(palette[`${hue}-700`], palette[`${hue}-400`]);

  return {
    solid: palette[`${hue}-600`],
    solidPressed: palette[`${hue}-800`],
    onSolid: color.textOnDark,
    weak: pick(palette[`${hue}-50`], palette[`${hue}-950`]),
    soft: pick(palette[`${hue}-300`], palette[`${hue}-700`]),
    line: tone,
    text: tone,
    icon: tone,
    a12: COLOR.Alpha(palette[`${hue}-500`], 12),
  };
};

export const createTones = (theme: Theme): Record<Color, Tone> => {
  const { color, pick } = theme;

  return {
    primary: {
      solid: color.backgroundBrandDefault,
      solidPressed: color.backgroundBrandStronger,
      onSolid: color.textOnDark,
      weak: color.backgroundBrandWeakest,
      soft: pick(palette["primary-300"], palette["primary-700"]),
      line: color.borderBrand,
      text: color.textBrand,
      icon: color.iconBrand,
      a12: color.transparentBrand12,
    },
    gray: {
      solid: color.backgroundNeutralDefault,
      solidPressed: color.backgroundNeutralStronger,
      onSolid: color.textOnDark,
      weak: color.backgroundNeutralWeakest,
      soft: color.borderNeutralWeaker,
      line: color.borderDefault,
      text: color.textSecondary,
      icon: color.iconSecondary,
      a12: color.transparentNeutral12,
    },
    red: {
      solid: color.backgroundDangerDefault,
      solidPressed: color.backgroundDangerStronger,
      onSolid: color.textOnDark,
      weak: color.backgroundDangerWeakest,
      soft: color.borderDangerWeaker,
      line: color.borderDanger,
      text: color.textDanger,
      icon: color.iconDanger,
      a12: color.transparentDanger12,
    },
    white: {
      solid: color.backgroundFloating,
      solidPressed: color.borderDefault,
      onSolid: color.textPrimary,
      weak: color.backgroundDefault,
      soft: color.borderSubtle,
      line: color.borderDefault,
      text: color.textPrimary,
      icon: color.iconPrimary,
      a12: color.transparentNeutral12,
    },
    blue: paletteTone("blue", theme),
    purple: paletteTone("purple", theme),
    pink: paletteTone("pink", theme),
    orange: paletteTone("orange", theme),
    yellow: paletteTone("yellow", theme),
    green: paletteTone("green", theme),
    teal: paletteTone("teal", theme),
    cyan: paletteTone("cyan", theme),
  };
};

export const createStatusTones = (theme: Theme): Record<Status, Tone> => {
  const { color } = theme;
  const tones = createTones(theme);

  return {
    primary: tones.primary,
    secondary: tones.gray,
    danger: tones.red,
    information: {
      ...tones.blue,
      weak: color.backgroundInfoWeakest,
      soft: color.borderInfoWeaker,
      text: color.textInfo,
      icon: color.iconInfo,
    },
    success: {
      ...tones.green,
      weak: color.backgroundSuccessWeakest,
      soft: color.borderSuccessWeaker,
      text: color.textSuccess,
      icon: color.iconSuccess,
    },
    warning: {
      ...tones.orange,
      weak: color.backgroundWarningWeakest,
      soft: color.borderWarningWeaker,
      text: color.textWarning,
      icon: color.iconWarning,
    },
  };
};

/** Etkin temanın renk ve durum tonları. */
export const useTones = createStyles((theme) => ({ color: createTones(theme), status: createStatusTones(theme) }));
