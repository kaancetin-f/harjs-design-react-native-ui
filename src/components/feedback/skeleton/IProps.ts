import type { DimensionValue, StyleProp, ViewProps, ViewStyle } from "react-native";

export type SkeletonShape = "line" | "circle" | "block";

interface IProps extends Omit<ViewProps, "children" | "style"> {
  /** Line 120×10, Circle 32×32, Block 96×48. @default "line" */
  shape?: SkeletonShape;
  width?: DimensionValue;
  /** A Circle without a height is as tall as it is wide. */
  height?: DimensionValue;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
