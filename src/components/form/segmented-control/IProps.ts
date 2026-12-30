import type { ReactElement, ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";

export type SegmentedControlSize = "sm" | "md";

export type SegmentedControlOption = {
  value: string;
  /** Visible text. Options with only an icon need an `accessibilityLabel`. */
  label?: ReactNode;
  icon?: ReactElement;
  disabled?: boolean;
  accessibilityLabel?: string;
};

interface IProps extends Omit<ViewProps, "children" | "style"> {
  options: SegmentedControlOption[];
  /** Controlled selected value. */
  value?: string;
  /** Initial value when uncontrolled. Defaults to the first enabled option. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Sm is 36 and Md is 44 high. */
  size?: SegmentedControlSize;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
