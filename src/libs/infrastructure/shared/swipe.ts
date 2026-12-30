export type SwipeDirection = "left" | "right" | "up" | "down";

/** Bu hızın (nokta/ms) üstündeki kısa çekişler de kapatır. */
const FLICK_VELOCITY = 0.5;

const isVertical = (directions: SwipeDirection[]) => directions.includes("up") || directions.includes("down");

/** Yalnız izin verilen yönlere doğru sürüklenir; ters yöne çekiş öğeyi oynatmaz. */
export const travel = (directions: SwipeDirection[], dx: number, dy: number): number => {
  const vertical = isVertical(directions);
  const distance = vertical ? dy : dx;
  const min = directions.includes(vertical ? "up" : "left") ? -Infinity : 0;
  const max = directions.includes(vertical ? "down" : "right") ? Infinity : 0;
  return Math.min(Math.max(distance, min), max);
};

/** Hareket izin verilen eksende belirginse kaydırma sayılır; yoksa içerideki listeye ve düğmelere bırakılır. */
export const isSwipe = (directions: SwipeDirection[], dx: number, dy: number, threshold: number): boolean => {
  const [along, across] = isVertical(directions) ? [dy, dx] : [dx, dy];
  return Math.abs(travel(directions, dx, dy)) > threshold && Math.abs(along) > 2 * Math.abs(across);
};

export const isDismissed = (
  directions: SwipeDirection[],
  { dx, dy, vx, vy }: { dx: number; dy: number; vx: number; vy: number },
  distance: number,
): boolean => {
  const moved = travel(directions, dx, dy);
  const velocity = travel(directions, vx, vy);
  return Math.abs(moved) > distance || (moved !== 0 && Math.abs(velocity) > FLICK_VELOCITY);
};
