import { palette } from "../../../../assets/tokens/primitives";
import type { Theme } from "../../../../libs/core/application/contexts/theme";
import type { Color, Variants } from "../../../../libs/infrastructure/types";

export type CardColors = { background: string; border: string; text: string };
type Hue = Exclude<Color, "white">;

const whiteCard = (variant: Variants, checked: boolean, pressed: boolean, { color }: Theme): CardColors => {
  if (variant === "outlined")
    return {
      background: pressed ? color.transparentNeutral12 : checked ? color.transparentNeutral8 : "transparent",
      border: checked ? color.borderDefault : color.borderSubtle,
      text: color.textPrimary,
    };

  const dashed = variant === "dashed";
  return {
    background: pressed
      ? color.backgroundSurface
      : checked
        ? color.backgroundSubtle
        : dashed
          ? "transparent"
          : color.backgroundFloating,
    border: variant === "surface-borderless" ? "transparent" : checked ? color.borderStrong : color.borderDefault,
    text: checked ? color.textPrimary : color.textSecondary,
  };
};

/** Kartın zemin, çerçeve ve metin rengi (React paketindeki color.checked / color.unchecked şablonları). */
export const cardColors = (
  variant: Variants,
  color: Color,
  checked: boolean,
  pressed: boolean,
  theme: Theme,
): CardColors => {
  if (color === "white") return whiteCard(variant, checked, pressed, theme);

  const hue: Hue = color;
  const { pick } = theme;
  const text = checked
    ? pick(palette[`${hue}-800`], palette[`${hue}-200`])
    : pick(palette[`${hue}-700`], palette[`${hue}-300`]);

  switch (variant) {
    case "filled": {
      const solid =
        checked && pressed
          ? pick(palette[`${hue}-700`], palette[`${hue}-300`])
          : checked || pressed
            ? palette[`${hue}-600`]
            : palette[`${hue}-500`];
      return { background: solid, border: solid, text: palette.white };
    }
    case "surface":
    case "surface-borderless": {
      const background = checked
        ? pressed
          ? palette[`${hue}-400`]
          : pick(palette[`${hue}-200`], palette[`${hue}-800`])
        : pressed
          ? pick(palette[`${hue}-300`], palette[`${hue}-700`])
          : pick(palette[`${hue}-100`], palette[`${hue}-900`]);
      const border = checked
        ? pick(palette[`${hue}-300`], palette[`${hue}-700`])
        : pick(palette[`${hue}-200`], palette[`${hue}-800`]);
      return { background, border: variant === "surface" ? border : "transparent", text };
    }
    default:
      return {
        background: pressed
          ? pick(palette[`${hue}-200`], palette[`${hue}-800`])
          : checked
            ? pick(palette[`${hue}-50`], palette[`${hue}-950`])
            : "transparent",
        border: checked ? palette[`${hue}-600`] : palette[`${hue}-500`],
        text,
      };
  }
};
