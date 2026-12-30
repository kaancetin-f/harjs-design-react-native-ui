import type { Color, Variants } from "../../../libs/infrastructure/types";

/** Bir rengin rol zinciri; değerler etkin temaya göre çözülmüş renklerdir. */
export type ButtonRole = {
  solid: string;
  solidPressed: string;
  tone: string;
  border: string;
  a0: string;
  a12: string;
  subtle: string;
  subtlePressed: string;
  subtleText: string;
  /** Dolu zemindeki metin; verilmezse `ButtonTones.onSolid`. */
  onSolid?: string;
};

export type ButtonTones = {
  onSolid: string;
  borderSubtle: string;
  iconPrimary: string;
  iconSecondary: string;
};

const TRANSPARENT = "transparent";

/** Varyant ve durumdan zemin, çerçeve, metin ve ikon rengini seçer (React paketindeki color.template.css). */
export const resolveColors = (
  variant: Variants,
  color: Color,
  role: ButtonRole,
  tones: ButtonTones,
  pressed: boolean,
) => {
  if (variant === "filled") {
    return {
      background: pressed ? role.solidPressed : role.solid,
      border: TRANSPARENT,
      text: role.onSolid ?? tones.onSolid,
      icon: role.onSolid ?? tones.onSolid,
    };
  }

  if (variant === "surface" || variant === "surface-borderless") {
    return {
      background: pressed ? role.subtlePressed : role.subtle,
      border: variant === "surface" ? tones.borderSubtle : TRANSPARENT,
      text: role.subtleText,
      icon: role.subtleText,
    };
  }

  // Caner: Neutral Outlined ikonu Icon/secondary; Neutral Ghost ikonu basılıyken Icon/primary olur
  const neutralIcon = variant === "borderless" && pressed ? tones.iconPrimary : tones.iconSecondary;

  return {
    background: pressed ? role.a12 : role.a0,
    border: variant === "borderless" ? TRANSPARENT : role.border,
    text: role.tone,
    icon: color === "gray" ? neutralIcon : role.tone,
  };
};

/** Küçük butonlarda görünümü bozmadan dokunma alanını en az `target` yüksekliğe çıkarır. */
export const touchSlop = (height: number, target: number) => Math.max(0, Math.ceil((target - height) / 2));
