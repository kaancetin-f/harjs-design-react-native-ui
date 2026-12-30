import type { TableColumnProps } from "../../../libs/infrastructure/types";
import { normalizeText } from "../../../libs/infrastructure/shared/SEARCH.ts";

export type SortDirection = "asc" | "desc" | null;
export type Sort<T> = { key: keyof T; direction: SortDirection };
export type TableSelectionState = "none" | "some" | "all";

export const getColumnValue = <T extends object>(item: T, key: TableColumnProps<T>["key"]): unknown => {
  if (key == null) return undefined;
  if (typeof key !== "object") return item[key];

  const nested = item[key.field];
  return nested && typeof nested === "object" ? (nested as Record<string, unknown>)[key.nestedKey] : undefined;
};

export const getColumnField = <T>(key: TableColumnProps<T>["key"]): keyof T | undefined =>
  typeof key === "object" ? key.field : key;

/** Hücre `render` vermediğinde yazılan metin. */
export const getCellText = (value: unknown, locale?: string): string => {
  if (value == null || typeof value === "boolean") return "";
  if (value instanceof Date) return value.toLocaleDateString(locale);
  return typeof value === "object" ? "" : String(value);
};

/** Hücrelerden herhangi biri aranan metni içeriyorsa true döner. */
export const matchesSearch = (values: unknown[], text: string, locale?: string): boolean => {
  const needle = normalizeText(text.trim(), locale);
  return !needle || values.some((value) => normalizeText(getCellText(value, locale), locale).includes(needle));
};

/** Başlığa her basışta sıralama artan, azalan ve kapalı olarak döner. */
export const nextSortDirection = (current: SortDirection | undefined): SortDirection => {
  if (current === "asc") return "desc";
  if (current === "desc") return null;
  return "asc";
};

const compareValues = (a: unknown, b: unknown, locale?: string): number => {
  if (typeof a === "string" && typeof b === "string") return a.localeCompare(b, locale);
  const [left, right] = [a as number, b as number];
  return left < right ? -1 : left > right ? 1 : 0;
};

/** Boş değerler iki yönde de sonda kalır. */
export const sortRows = <T extends object>(
  rows: T[],
  sort: Sort<T> | undefined,
  columns: TableColumnProps<T>[],
  locale?: string,
): T[] => {
  if (!sort?.direction) return rows;
  const key = columns.find((column) => getColumnField(column.key) === sort.key)?.key ?? sort.key;
  const sign = sort.direction === "asc" ? 1 : -1;

  return [...rows].sort((a, b) => {
    const [left, right] = [getColumnValue(a, key), getColumnValue(b, key)];
    if (left == null || right == null) return Number(left == null) - Number(right == null);
    return compareValues(left, right, locale) * sign;
  });
};

/** Görünen satırlara göre "tümünü seç" kutusu. Kilitli satırlar değiştirilemediği için sayılmaz. */
export const getSelectionState = (
  rows: { key: string; disabled: boolean }[],
  selected: ReadonlySet<string>,
): TableSelectionState => {
  const enabled = rows.filter((row) => !row.disabled);
  const count = enabled.filter((row) => selected.has(row.key)).length;

  if (count === 0) return "none";
  return count === enabled.length ? "all" : "some";
};

/**
 * Sütun genişlikleri. Tablo ekrandan darsa boşluk, genişliği verilmemiş sütunlara eşit dağılır; hepsinin
 * genişliği verilmişse hepsi büyür.
 */
export const getColumnWidths = (widths: (number | undefined)[], available: number, minimum: number): number[] => {
  const base = widths.map((width) => width ?? minimum);
  const free = available - base.reduce((total, width) => total + width, 0);
  if (free <= 0 || base.length === 0) return base;

  const flexible = widths.filter((width) => width === undefined).length;
  const share = free / (flexible || base.length);
  return base.map((width, index) => (flexible === 0 || widths[index] === undefined ? width + share : width));
};
