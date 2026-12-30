import type { Tone } from "../../../libs/infrastructure/shared/TONES";
import type IProps from "./IProps";
import type { ITimelineConfig, TimelineSide } from "./IProps";

/** Öğenin içeriğinin çizgiye göre yanı; dönüşümlü düzende çift sıradakiler başa geçer. */
export const itemSide = (side: ITimelineConfig["side"], index: number, own?: TimelineSide): TimelineSide => {
  if (own) return own;
  if (side === "alternate") return index % 2 === 0 ? "end" : "start";
  return side ?? "end";
};

export const indicatorColors = (
  variant: NonNullable<IProps["variant"]>,
  tone: Tone,
  isDot: boolean,
  isWhite: boolean,
) => {
  switch (variant) {
    case "surface":
      return { background: tone.weak, border: tone.soft, text: tone.text };
    case "outlined":
      return { background: "transparent", border: tone.line, text: tone.text };
    case "borderless":
      return { background: isDot ? tone.text : "transparent", border: "transparent", text: tone.text };
    default:
      // Beyaz işaret açık zeminde yalnız çerçevesiyle görünür
      return { background: tone.solid, border: isWhite ? tone.line : tone.solid, text: tone.onSolid };
  }
};
