export type RingParts =
  | { type: "none" }
  | { type: "full" }
  /** Yarım halkadan uzun yay: başa ve sona yaslanan, üst üste binen iki yarım halka. */
  | { type: "long"; halves: [first: number, last: number] }
  /** Kısa yay: `clip` kadar dönmüş yarım pencerenin içinde `half` kadar dönmüş yarım halka. */
  | { type: "short"; clip: number; half: number };

const HALF = 180;

/** Yayı, sağ yarısı görünen halkaların dönüş açılarına ayırır. */
export const ringParts = (start: number, sweep: number): RingParts => {
  if (sweep <= 0) return { type: "none" };
  if (sweep >= 2 * HALF) return { type: "full" };
  if (sweep > HALF) return { type: "long", halves: [start, start + sweep - HALF] };
  return { type: "short", clip: start, half: sweep - HALF };
};
