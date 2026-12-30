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

export type CheckboxSize = Extract<Sizes, "xs" | "sm" | "md">;

type Props = {
  /** Controlled state. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  /** Text under the label, aligned with it. */
  description?: string;
  /** Partial selection. Has no effect together with `checked`. */
  indeterminate?: boolean;
  size?: CheckboxSize;
  style?: StyleProp<ViewStyle>;
} & IVariantProps &
  IColorProps &
  IBorderProps &
  IUpperCaseProps &
  IValidationProps &
  IDisabledProps &
  Omit<ViewProps, "children" | "style">;

export default Props;
