import type { ReactElement, ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { Sizes } from "../../../libs/infrastructure/types";
import type { IBorderProps, IColorProps, IDisabledProps } from "../../../libs/infrastructure/types/IGlobalProps";
import type IButtonProps from "../../form/button/IProps";
import type { TreeViewKey } from "./helpers";

export type { TreeViewKey };

export type TreeViewSize = Extract<Sizes, "xs" | "sm" | "md" | "lg">;

export interface ITreeViewRenderInfo<T> {
  /** Position among its siblings. */
  index: number;
  /** 0 for root items; each `subitems` level adds 1. */
  level: number;
  group: boolean;
  expanded: boolean;
  /** Its subitems are being loaded with `loadItems`. */
  loading: boolean;
  disabled: boolean;
  /** Selected, or checked with `config.checkbox`. A group is checked when all of its subitems are. */
  selected: boolean;
  indeterminate: boolean;
  /** Number of the selected leaves under the item. */
  selectedCount: number;
  /** Number of the leaves under the item. */
  totalCount: number;
  /** Groups from the root to the item. */
  parents: T[];
}

/** Texts that are not given come from `config.locale`. */
export interface ITreeViewTexts {
  search?: string;
  expandAll?: string;
  collapseAll?: string;
  /** Shown when the tree has no items. */
  empty?: ReactNode;
  /** Shown when no item matches the search. */
  noResults?: ReactNode;
  /** Shown in an open group without subitems. */
  groupEmpty?: ReactNode;
  loadError?: string;
  retry?: string;
}

export interface ITreeViewConfig {
  title?: ReactNode;
  search?: boolean;
  /** Button that opens or closes all groups. An object changes its look. */
  expandAll?: boolean | Pick<IButtonProps, "variant" | "color" | "border" | "size">;
  /** `row`: pressing the row opens the group. `icon`: only the arrow opens it. @default "row" */
  expandOn?: "row" | "icon";
  /** Indents the subitems. There is no guide line without it. @default true */
  indent?: boolean;
  /** Vertical line under an open group. @default true */
  guide?: boolean;
  /** @default true */
  animation?: boolean;
  /** Without `collapse`, the `expand` icon turns 90 degrees in an open group. */
  icons?: Partial<Record<"expand" | "collapse" | "search", ReactElement>>;
  texts?: ITreeViewTexts;
  /** @default "tr" */
  locale?: Intl.LocalesArgument;
}

export interface IMultiple<T> {
  /**
   * Pressing an item adds it to the selection or removes it. A group is selected by its row only with
   * `expandOn: "icon"`; otherwise its row opens it.
   */
  multiple: true;
  /** Controlled. With `config.checkbox` it holds only the keys of the leaves. */
  value?: TreeViewKey[];
  defaultValue?: TreeViewKey[];
  onChange?: (value: TreeViewKey[], items: T[]) => void;
  /** `checkbox` adds a checkbox to the rows. Checking a group checks its subitems too. */
  config?: ITreeViewConfig & { checkbox?: boolean };
}

export interface ISingle<T> {
  multiple?: false;
  /** Controlled; `null` when nothing is selected. */
  value?: TreeViewKey | null;
  defaultValue?: TreeViewKey | null;
  onChange?: (value: TreeViewKey, item: T) => void;
  config?: ITreeViewConfig & { checkbox?: false };
}

type Props<T extends object> = {
  /** Nested items are given in the `subitems` field. */
  data: T[];
  itemKey: (item: T) => TreeViewKey;
  /** The returned items are laid out in a row, so an icon and a text can be given together. */
  renderItem: (item: T, info: ITreeViewRenderInfo<T>) => ReactNode;
  /** `filled` paints the selected row with the solid color. @default "surface" */
  variant?: "filled" | "surface";
  size?: TreeViewSize;
  /** Controlled keys of the open groups. */
  expanded?: TreeViewKey[];
  /** Initial value when uncontrolled; `true` opens all groups. */
  defaultExpanded?: boolean | TreeViewKey[];
  onExpand?: (expanded: TreeViewKey[]) => void;
  /** Groups whose subitems are loaded later. Used with `loadItems`. */
  itemLazy?: (item: T) => boolean;
  /** Called when a lazy group is first opened. The component keeps the result. */
  loadItems?: (item: T) => Promise<T[]>;
  /** Items that cannot be selected. Subitems of a disabled group are disabled as well. */
  itemDisabled?: (item: T) => boolean;
  /**
   * Text used by the search and as the accessible name of the arrow and the checkbox. Defaults to the text and
   * number fields of the item.
   */
  searchText?: (item: T) => string;
  style?: StyleProp<ViewStyle>;
} & (IMultiple<T> | ISingle<T>) &
  IColorProps &
  IBorderProps &
  IDisabledProps &
  Omit<ViewProps, "children" | "style">;

export default Props;
