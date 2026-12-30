import type { ColumnSize, ColumnSpan } from "./column/IProps";
import type { GridSpan } from "./grid/IProps";

/** React paketindeki kırılımlar; ölçü ekranın değil pencerenin genişliğidir. */
const BREAKPOINTS = [
  ["xl", 1200],
  ["lg", 992],
  ["md", 768],
  ["sm", 576],
  ["xs", 0],
] as const;

const TOTAL = 12;

/** Pencere genişliğine uyan en geniş kırılımın sütun sayısı. */
export const resolveSpan = (size: ColumnSize | undefined, width: number): ColumnSpan | undefined => {
  if (typeof size !== "object") return size;
  const match = BREAKPOINTS.find(([name, min]) => width >= min && size[name] !== undefined);
  return match && size[match[0]];
};

export const columnWidth = (size: ColumnSize | undefined, span: ColumnSpan | undefined, width: number) => {
  if (span !== undefined) return { width: `${(span / TOTAL) * 100}%` };
  // Boyutsuz sütunlar satırı eşit paylaşır, dar pencerede alt alta iner
  if (size === undefined && width >= BREAKPOINTS[3][1]) return { flexGrow: 1, flexShrink: 1, flexBasis: 0 };
  return { width: "100%" };
};

/** Tanımsız alanları atar; tanımsız bir değer önceki stili ezmesin. */
export const defined = <T extends object>(values: T): Partial<T> =>
  Object.fromEntries(Object.entries(values).filter(([, value]) => value !== undefined)) as Partial<T>;

/** `3` -> [1, 1, 1], `"1fr 2fr"` -> [1, 2]. Çözülemeyen parça 1 pay sayılır. */
export const parseColumns = (columns: number | string): number[] => {
  if (typeof columns === "number") return Array.from({ length: Math.max(1, Math.floor(columns)) }, () => 1);
  const weights = columns
    .trim()
    .split(/\s+/)
    .map((part) => {
      const weight = parseFloat(part);
      return weight > 0 ? weight : 1;
    });
  return weights.length > 0 ? weights : [1];
};

/** `index: null`, satırın sonunda boş kalan sütunlardır. */
export type GridCell = { index: number | null; span: number; weight: number };

/** Hücreleri sırayla satırlara yerleştirir; sığmayan hücre alt satıra geçer. */
export const placeCells = (spans: (GridSpan | undefined)[], weights: number[]): GridCell[][] => {
  const rows: GridCell[][] = [];
  let column = weights.length;

  const cell = (index: number | null, span: number): GridCell => ({
    index,
    span,
    weight: weights.slice(column, column + span).reduce((sum, weight) => sum + weight, 0),
  });
  const closeRow = () => {
    if (rows.length > 0 && column < weights.length) rows[rows.length - 1].push(cell(null, weights.length - column));
  };

  spans.forEach((value, index) => {
    const span = value === "full" ? weights.length : Math.min(Math.max(1, value ?? 1), weights.length);
    if (column + span > weights.length) {
      closeRow();
      rows.push([]);
      column = 0;
    }
    rows[rows.length - 1].push(cell(index, span));
    column += span;
  });
  closeRow();

  return rows;
};
