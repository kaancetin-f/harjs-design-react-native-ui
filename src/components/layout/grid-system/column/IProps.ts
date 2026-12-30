import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { IChildrenProps } from "../../../../libs/infrastructure/types/IGlobalProps";

export type ColumnSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type ColumnSize =
  | ColumnSpan
  | {
      xl?: ColumnSpan;
      lg?: ColumnSpan;
      md?: ColumnSpan;
      sm?: ColumnSpan;
      xs?: ColumnSpan;
    };

interface IProps extends IChildrenProps, Omit<ViewProps, "children" | "style"> {
  /** Share of the 12-column row, fixed or per breakpoint of the window width. */
  size?: ColumnSize;
  align?: "left" | "center" | "right";
  style?: StyleProp<ViewStyle>;
}

export default IProps;
