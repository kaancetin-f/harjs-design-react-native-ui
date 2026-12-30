export type Side = "top" | "right" | "bottom" | "left";
export type Size = { width: number; height: number };
export type Box = Size & { x: number; y: number };
export type Edges = Record<Side, number>;

export type Placement = { top: number; left: number; side: Side };
export type PlaceOptions = { trigger: Box; panel: Size; viewport: Size; insets: Edges; gap: number };

/** Panelin ekran kenarına en az uzaklığı */
export const VIEWPORT_PADDING = 10;
/** Okun panel köşesine en fazla ne kadar yaklaşabileceği; köşe yuvarlağına taşmasını önler. */
const ARROW_INSET = 12;

const OPPOSITE: Record<Side, Side> = { top: "bottom", bottom: "top", left: "right", right: "left" };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(min, value), Math.max(min, max));

const clampToViewport = (top: number, left: number, { panel, viewport, insets }: PlaceOptions) => ({
  top: clamp(top, insets.top + VIEWPORT_PADDING, viewport.height - insets.bottom - VIEWPORT_PADDING - panel.height),
  left: clamp(left, insets.left + VIEWPORT_PADDING, viewport.width - insets.right - VIEWPORT_PADDING - panel.width),
});

/** İstenen yana, sığmazsa karşısına, o da olmazsa en geniş yana açar. */
export const placeBeside = (preferred: Side, options: PlaceOptions): Placement => {
  const { trigger, panel, viewport, insets, gap } = options;
  const space: Edges = {
    top: trigger.y - insets.top,
    bottom: viewport.height - insets.bottom - trigger.y - trigger.height,
    left: trigger.x - insets.left,
    right: viewport.width - insets.right - trigger.x - trigger.width,
  };
  const fits = (side: Side) => space[side] >= gap + (side === "top" || side === "bottom" ? panel.height : panel.width);
  const widest = (Object.keys(space) as Side[]).reduce((best, side) => (space[side] > space[best] ? side : best));
  const side = [preferred, OPPOSITE[preferred]].find(fits) ?? widest;

  const centerX = trigger.x + trigger.width / 2 - panel.width / 2;
  const centerY = trigger.y + trigger.height / 2 - panel.height / 2;
  const position = {
    top: { top: trigger.y - panel.height - gap, left: centerX },
    bottom: { top: trigger.y + trigger.height + gap, left: centerX },
    left: { top: centerY, left: trigger.x - panel.width - gap },
    right: { top: centerY, left: trigger.x + trigger.width + gap },
  }[side];

  return { ...clampToViewport(position.top, position.left, options), side };
};

/** Menü: ekranın alt yarısında yukarı, sağ yarısında sağa hizalı açılır. */
export const placeMenu = (options: PlaceOptions): Placement => {
  const { trigger, panel, viewport, gap } = options;
  const above = trigger.y > viewport.height / 2;
  const top = above ? trigger.y - panel.height - gap : trigger.y + trigger.height + gap;
  const left = trigger.x > viewport.width / 2 ? trigger.x + trigger.width - panel.width : trigger.x;

  return { ...clampToViewport(top, left, options), side: above ? "top" : "bottom" };
};

/** Panel ekran kenarında kaydığında da tetikleyicinin ortasını gösteren ok konumu. */
export const arrowOffset = (trigger: Box, panel: Size, { top, left, side }: Placement): number => {
  const vertical = side === "top" || side === "bottom";
  const size = vertical ? panel.width : panel.height;
  const center = vertical ? trigger.x + trigger.width / 2 - left : trigger.y + trigger.height / 2 - top;

  return size <= ARROW_INSET * 2 ? size / 2 : clamp(center, ARROW_INSET, size - ARROW_INSET);
};
