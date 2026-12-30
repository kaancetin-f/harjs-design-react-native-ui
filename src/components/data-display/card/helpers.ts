import type { CardColors, Color, Variants } from "../../../libs/infrastructure/types";
import type { Tone } from "../../../libs/infrastructure/shared/TONES";

/** Eski gray-<ton> değerleri nötr kart görünümüne düşer. */
export const toToneName = (color: CardColors): Color => (color.startsWith("gray") ? "gray" : (color as Color));

/** Varyanta göre zemin ve çerçeve. Varsayılan yüzey nötr karttır. */
export const cardColors = (variant: Variants, tone: Tone, surface: string) => {
  switch (variant) {
    case "filled":
      return { backgroundColor: tone.solid, borderColor: tone.solid };
    case "surface":
      return { backgroundColor: tone.weak, borderColor: tone.soft };
    case "surface-borderless":
      return { backgroundColor: tone.weak, borderColor: "transparent" };
    case "borderless":
      return { backgroundColor: "transparent", borderColor: "transparent" };
    case "dashed":
      return { backgroundColor: surface, borderColor: tone.line };
    default:
      return { backgroundColor: surface, borderColor: tone.soft };
  }
};
