import type { Option } from "../../../libs/infrastructure/types";
import { normalizeText } from "../../../libs/infrastructure/shared/SEARCH.ts";

export const isSame = (a: Option, b: Option) => a.value === b.value && a.text === b.text;

export const isSelected = (selected: Option[], option: Option) => selected.some((item) => isSame(item, option));

export const filterOptions = (options: Option[], searchText: string): Option[] => {
  const query = normalizeText(searchText.trim());
  return query ? options.filter((option) => normalizeText(option.text).includes(query)) : options;
};

/** Yeni seçenek yalnız aynı metinde bir seçenek yokken önerilir. */
export const canCreate = (options: Option[], searchText: string): boolean => {
  const query = normalizeText(searchText.trim());
  return query.length > 0 && !options.some((option) => normalizeText(option.text) === query);
};

export const toggleOption = (selected: Option[], option: Option): Option[] =>
  isSelected(selected, option) ? selected.filter((item) => !isSame(item, option)) : [...selected, option];

/** Görünen seçeneklerin tümünü ekler; hepsi seçiliyse yalnız onları çıkarır, arama dışındakiler kalır. */
export const toggleAll = (selected: Option[], visible: Option[]): Option[] =>
  visible.every((option) => isSelected(selected, option))
    ? selected.filter((item) => !isSelected(visible, item))
    : [...selected, ...visible.filter((option) => !isSelected(selected, option))];
