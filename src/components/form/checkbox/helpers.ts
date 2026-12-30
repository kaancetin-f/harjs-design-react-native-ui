import type { Tone } from "../../../libs/infrastructure/shared/TONES";
import type { Variants } from "../../../libs/infrastructure/types";

/** Seçili kutunun rengi: dolu varyant rolün dolu zeminini, diğerleri çizgi ve ikon tonunu kullanır. */
export const choiceColors = (variant: Variants, tone: Tone, pressed: boolean) => {
  if (variant === "filled")
    return { background: pressed ? tone.solidPressed : tone.solid, border: tone.line, mark: tone.onSolid };

  const soft = variant === "surface" || variant === "surface-borderless";
  return {
    background: soft ? tone.weak : pressed ? tone.a12 : "transparent",
    border: variant === "surface-borderless" ? "transparent" : tone.line,
    mark: tone.icon,
  };
};
