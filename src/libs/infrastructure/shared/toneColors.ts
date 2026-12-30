import type { Variants } from "../types";
import type { Tone } from "./TONES";

/** Varyanta göre zemin, çerçeve, metin ve ikon rengi (Badge ve Chip'in ortak renk şablonu). */
export const toneColors = (variant: Variants, tone: Tone, pressed = false) => {
  switch (variant) {
    case "filled": {
      const solid = pressed ? tone.solidPressed : tone.solid;
      return { background: solid, border: solid, text: tone.onSolid, icon: tone.onSolid };
    }
    case "surface":
    case "surface-borderless":
      return {
        background: tone.weak,
        border: variant === "surface" ? tone.soft : "transparent",
        text: tone.text,
        icon: tone.icon,
      };
    default:
      return {
        background: pressed ? tone.a12 : "transparent",
        border: variant === "borderless" ? "transparent" : tone.line,
        text: tone.text,
        icon: tone.icon,
      };
  }
};
