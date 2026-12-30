import type { ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { TableColumnProps } from "../../../libs/infrastructure/types";
import type { Sort } from "./helpers";

export type { Sort };

export type Config = {
  /** @default "tr" */
  locale?: Intl.LocalesArgument;
  /** The rows come sorted, searched and paged from the server; Table only reports the changes. */
  isServerSide?: boolean;
  /** Sorts by pressing the column titles. */
  isProperties?: boolean;
  /** Field that searches all visible columns. With `isServerSide` only `onChange` is called. */
  globalSearch?: boolean | { placeholder?: string; onChange?: (text: string) => void };
  /** Tints every second row. */
  isStriped?: boolean;
  /** Rows scroll under the titles after this height. */
  scroll?: { maxHeight: number };
};

interface IProps<T extends object> extends Omit<ViewProps, "children" | "style"> {
  /** Unique key of a row. Needed for the selection. Defaults to the position of the row. */
  trackBy?: (item: T) => string;
  title?: string;
  description?: string;
  /** Shown above the rows, next to the search. */
  extra?: ReactNode;
  data: T[];
  columns: TableColumnProps<T>[];
  rowBackgroundColor?: (item: T) => string | undefined;
  /** Adds a checkbox to the rows. Called with all selected items, on other pages too. */
  selections?: (selectionItems: T[]) => void;
  selectionDisabled?: (item: T) => boolean;
  /** Selected items at the start. A new list replaces the selection. */
  previousSelections?: T[];
  /** Called when the sorting changes with `isServerSide`. `query` looks like `name=asc`. */
  sortedParams?: (params: Sort<T>[], query: string) => void;
  /** Called when a row is pressed outside its checkbox. */
  onRowPress?: (item: T) => void;
  pagination?: {
    /** Used with `isServerSide`; otherwise the rows are counted. */
    totalRecords: number;
    /** Initial number of the rows on a page. */
    perPage: number;
    /** Controlled page. */
    currentPage?: number;
    onChange?: (currentPage: number, perPage: number) => void;
  };
  config?: Config;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
