import type { ReactElement } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { Sizes } from "../../../libs/infrastructure/types";
import type {
  IBorderProps,
  IColorProps,
  IDisabledProps,
  IUpperCaseProps,
  IValidationProps,
  IVariantProps,
} from "../../../libs/infrastructure/types/IGlobalProps";

export type SwitchSize = Extract<Sizes, "xs" | "sm" | "md">;

interface IProps
  extends
    IVariantProps,
    IColorProps,
    IBorderProps,
    IUpperCaseProps,
    IValidationProps,
    IDisabledProps,
    Omit<ViewProps, "children" | "style"> {
  /** Controlled state. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  /** Text under the label, aligned with it. */
  description?: string;
  size?: SwitchSize;
  /** Icons drawn on the empty side of the track. */
  icon?: { checked?: ReactElement; unchecked?: ReactElement };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
