// Figma'da değişken karşılığı olmayan, fakat tasarım kararı olarak sabitlenen ölçekler.
// Kaynak: @harjs/react-ui paketindeki core/scale.css. Bileşen stili ham değer yazmaz.

/** Kontrol yükseklikleri (Button, Icon Button, segment, chip ...). */
export const controlSize = {
  xs: 24,
  sm: 28,
  md: 36,
  lg: 44,
  xl: 52,
  "2xl": 60,
} as const;

/** İkon ölçüleri. */
export const iconSize = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
} as const;

/** 80'den büyük genişlik ve yükseklikler; daha küçükleri için space kullanılır. */
export const size = {
  88: 88,
  96: 96,
  112: 112,
  128: 128,
  136: 136,
  144: 144,
  150: 150,
  152: 152,
  160: 160,
  168: 168,
  176: 176,
  192: 192,
  200: 200,
  220: 220,
  224: 224,
  232: 232,
  240: 240,
  248: 248,
  250: 250,
  256: 256,
  260: 260,
  264: 264,
  280: 280,
  288: 288,
  296: 296,
  320: 320,
  328: 328,
  336: 336,
  352: 352,
  360: 360,
  384: 384,
  420: 420,
  448: 448,
  480: 480,
  512: 512,
  576: 576,
  640: 640,
  720: 720,
  768: 768,
  896: 896,
  960: 960,
  1024: 1024,
  1140: 1140,
  1200: 1200,
  1280: 1280,
  1320: 1320,
} as const;

/** iOS ve Android'in önerdiği en küçük dokunma alanı. */
export const TOUCH_TARGET = 44;

/** Hareket süreleri (ms). */
export const duration = {
  40: 40,
  100: 100,
  120: 120,
  140: 140,
  150: 150,
  160: 160,
  180: 180,
  200: 200,
  220: 220,
  240: 240,
  260: 260,
  280: 280,
  360: 360,
  420: 420,
  650: 650,
  750: 750,
  900: 900,
  1000: 1000,
  1200: 1200,
  1400: 1400,
  1600: 1600,
  2400: 2400,
  2600: 2600,
  2800: 2800,
} as const;

/** cubic-bezier eğrileri (x1, y1, x2, y2). */
export const ease = {
  standard: [0, 0, 0.2, 1],
  emphasized: [0.22, 1, 0.36, 1],
  move: [0.2, 0, 0, 1],
  // CSS'teki ease, ease-out, ease-in-out ve linear
  css: [0.25, 0.1, 0.25, 1],
  out: [0, 0, 0.58, 1],
  inOut: [0.42, 0, 0.58, 1],
  linear: [0, 0, 1, 1],
} as const;
