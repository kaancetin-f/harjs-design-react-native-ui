import type { palette } from "../../../assets/tokens/primitives";
import type { PieChartDataType } from "../../../libs/infrastructure/types";

type PaletteName = keyof typeof palette;

// [dilim zemini, üzerindeki metin]
const SLICE_COLORS: readonly (readonly [PaletteName, PaletteName])[] = [
  ["yellow-300", "black"],
  ["yellow-400", "black"],
  ["orange-400", "white"],
  ["red-500", "white"],
  ["pink-600", "white"],
  ["purple-900", "white"],
  ["purple-700", "white"],
  ["blue-700", "white"],
  ["cyan-700", "white"],
  ["teal-400", "black"],
];

// Dilimler arasındaki ayırıcı boşluğun genişliği (%)
const GAP = 0.5;

export type PieSlice = {
  key: string;
  text: string;
  percent: number;
  background: PaletteName;
  color: PaletteName;
};

export type PieArc = { key: string; background: PaletteName; start: number; length: number };

// Her değeri toplam içindeki yüzdesine çevirir; renkler ondan fazla dilimde baştan başlar.
export const getSlices = (data: PieChartDataType[]): PieSlice[] => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const seen = new Map<string, number>();

  return data.map((item, index) => {
    const [background, color] = SLICE_COLORS[index % SLICE_COLORS.length];
    // Aynı metin birden çok kez gelebilir; kaçıncı olduğu anahtarı benzersiz yapar.
    const order = seen.get(item.text) ?? 0;
    seen.set(item.text, order + 1);

    return {
      key: `${item.text}-${order}`,
      text: item.text,
      percent: total > 0 ? (item.value / total) * 100 : 0,
      background,
      color,
    };
  });
};

export const formatPercent = (percent: number): string => String(Math.round(percent * 10) / 10);

// Dilimleri halka üstünde ardışık yaylara dizer; tek dilim boşluksuz tam halkadır.
export const getArcs = (slices: PieSlice[]): PieArc[] => {
  const visible = slices.filter((slice) => slice.percent > 0);
  const gap = visible.length > 1 ? GAP : 0;
  let start = 0;

  return visible.map(({ key, percent, background }) => {
    const arc = { key, background, start: start + gap / 2, length: Math.max(percent - gap, 0) };
    start += percent;
    return arc;
  });
};
