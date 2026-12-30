import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { IColorProps, ISizeProps } from "../../../libs/infrastructure/types/IGlobalProps";

interface IProps extends IColorProps, ISizeProps, Omit<ViewProps, "children" | "style"> {
  /** Between 0 and 100. */
  value: number;
  /** Inverts the colors that `config.autoColor` picks. */
  reverse?: boolean;
  /** Shows the percentage. */
  isVisibleValue?: boolean;
  /** @default "line" */
  type?: "line" | "circle";
  config?: {
    /** Picks the color from the value (red, orange, blue, green). Ignored when `color` is set. */
    autoColor?: boolean;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
