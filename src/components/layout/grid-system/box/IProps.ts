import type { DimensionValue, StyleProp, ViewProps, ViewStyle } from "react-native";
import type { IChildrenProps } from "../../../../libs/infrastructure/types/IGlobalProps";

interface IProps extends IChildrenProps, Omit<ViewProps, "children" | "style"> {
  /** Horizontal distribution of the children. @default "flex-start" */
  direction?: "flex-start" | "center" | "flex-end";
  /** Space between the children. @default 8 */
  gap?: Extract<DimensionValue, number | string>;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
