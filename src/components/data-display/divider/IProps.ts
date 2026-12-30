import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { IChildrenProps, IColorProps } from "../../../libs/infrastructure/types/IGlobalProps";

export type DividerOrientation = "horizontal" | "vertical";
export type DividerVariant = "fade" | "solid" | "dashed";
export type DividerAlign = "start" | "center" | "end";

interface IProps extends IChildrenProps, IColorProps, Omit<ViewProps, "children" | "style"> {
  orientation?: DividerOrientation;
  variant?: DividerVariant;
  /** Position of the label on the line. @default "center" */
  align?: DividerAlign;
  config?: {
    /** Outer margin on both axes. @default 24 above and below, 16 beside a vertical divider */
    margin?: ViewStyle["margin"];
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
