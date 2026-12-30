import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { PieChartDataType } from "../../../libs/infrastructure/types";

interface IProps extends Omit<ViewProps, "children" | "style"> {
  title: string;
  data: PieChartDataType[];
  /** Diameter of the chart. @default 200 */
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
