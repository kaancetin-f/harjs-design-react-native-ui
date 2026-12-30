/** Seçili yüzeyin yeri: iz `inset` iç boşluklu, eşit genişlikteki seçenekler arasında `gap` vardır. */
export const indicatorRect = (
  index: number,
  count: number,
  track: { width: number; height: number },
  inset: number,
  gap: number,
) => {
  const safe = Math.max(1, count);
  const width = Math.max(0, (track.width - inset * 2 - gap * (safe - 1)) / safe);

  return { x: inset + (width + gap) * Math.max(0, index), y: inset, width, height: track.height - inset * 2 };
};
