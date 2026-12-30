import type { Tone } from "../../../libs/infrastructure/shared/TONES";
import type { Variants } from "../../../libs/infrastructure/types";

/** Çerçeveli chip de zayıf zemin taşır; yalnız dashed ve borderless saydamdır. */
export const chipColors = (variant: Variants, tone: Tone) => {
  if (variant === "filled") return { background: tone.solid, border: tone.solid, text: tone.onSolid, icon: tone.onSolid };

  const borders: Record<Exclude<Variants, "filled">, string> = {
    outlined: tone.line,
    dashed: tone.line,
    surface: tone.soft,
    "surface-borderless": "transparent",
    borderless: "transparent",
  };

  return {
    background: variant === "dashed" || variant === "borderless" ? "transparent" : tone.weak,
    border: borders[variant],
    text: tone.text,
    icon: tone.icon,
  };
};
