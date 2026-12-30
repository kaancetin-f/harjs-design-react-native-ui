import type { DividerAlign } from "./IProps";

/** Solan çizginin geçişi; etiketli çizgi yalnız dış ucunda solar, kısa kalan uç düz çizilir. */
export const fadeGradient = (
  color: string,
  vertical: boolean,
  part: "only" | "first" | "last",
  align: DividerAlign,
): string | undefined => {
  const direction = vertical ? "to bottom" : "to right";
  if (part === "only") return `linear-gradient(${direction}, transparent, ${color}, transparent)`;
  if ((part === "first" && align === "start") || (part === "last" && align === "end")) return undefined;
  return part === "first"
    ? `linear-gradient(${direction}, transparent, ${color})`
    : `linear-gradient(${direction}, ${color}, transparent)`;
};
