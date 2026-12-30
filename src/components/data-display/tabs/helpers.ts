/** Kapanan sekmelerden sonra sıra listenin dışında kalabilir; en yakın sekmeye çekilir. */
export const clampIndex = (index: number, length: number) =>
  length <= 0 ? 0 : Math.min(Math.max(index, 0), length - 1);

/** Sekmenin görünmesi için gereken kaydırma; zaten görünüyorsa undefined döner. */
export const scrollOffset = (start: number, size: number, offset: number, viewport: number): number | undefined => {
  if (viewport <= 0) return undefined;
  if (start < offset) return start;
  if (start + size > offset + viewport) return start + size - viewport;
  return undefined;
};
