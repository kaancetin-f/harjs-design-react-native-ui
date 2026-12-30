/** Caner: 295 derecelik yay. Kalan 65 derece boşluktur. */
const ARC_DEGREES = 295;

/** Halkanın yarıçapını ve çizgi desenini, kutunun içinde kalacak şekilde hesaplar. */
export const trackGeometry = (size: number, strokeWidth: number) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const arc = (circumference * ARC_DEGREES) / 360;

  return { center: size / 2, radius, dash: [arc, circumference - arc] as [number, number] };
};
