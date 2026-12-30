import type { DimensionValue, StyleProp, ViewProps, ViewStyle } from "react-native";
import type { IChildrenProps } from "../../../../libs/infrastructure/types/IGlobalProps";

export type GridSpan = number | "full";

interface IProps extends IChildrenProps, Omit<ViewProps, "children" | "style"> {
  /** Equal column count, or column shares such as `"1fr 2fr 1fr"`. @default 1 */
  columns?: number | string;
  /** Vertical alignment of the cells in a row. @default "stretch" */
  alignItems?: ViewStyle["alignItems"];
  gap?: number;
  rowGap?: number;
  columnGap?: number;
  width?: DimensionValue;
  height?: DimensionValue;
  style?: StyleProp<ViewStyle>;
}

export interface IItemProps extends IChildrenProps, Omit<ViewProps, "children" | "style"> {
  /** How many columns the cell covers; `full` takes the whole row. @default 1 */
  colSpan?: GridSpan;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
