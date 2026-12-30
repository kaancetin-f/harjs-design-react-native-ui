import type { ReactNode, Ref } from "react";
import type { StyleProp, TextInputInstance, TextInputProps, ViewStyle } from "react-native";
import type {
  IBorderProps,
  IChildrenProps,
  IColorProps,
  IDisabledProps,
  ISizeProps,
  IUpperCaseProps,
  IValidationProps,
  IVariantProps,
} from "../../../libs/infrastructure/types/IGlobalProps";

export type InputType = "text" | "password" | "number" | "email" | "tel" | "url";

export interface IIconSlotProps extends IChildrenProps {
  position: "start" | "end";
  /** Makes the icon a button. Give it an `accessibilityLabel`. */
  onPress?: () => void;
  accessibilityLabel?: string;
}

export interface IInputBaseProps
  extends
    IVariantProps,
    IColorProps,
    IBorderProps,
    ISizeProps,
    IValidationProps,
    IDisabledProps,
    Omit<TextInputProps, "children" | "style" | "ref" | "placeholderTextColor"> {
  ref?: Ref<TextInputInstance>;
  /** Label above the field. Without it the placeholder floats over the border while the field has a value. */
  label?: string;
  /** Shows the required mark. */
  required?: boolean;
  style?: StyleProp<ViewStyle>;
}

interface IProps extends IInputBaseProps, IUpperCaseProps {
  /** `Input.Icon`, `Input.AddonBefore` and `Input.AddonAfter`. */
  children?: ReactNode;
  /** Sets the keyboard, autofill and capitalization. `number` takes digits only; use `Input.Decimal` for fractions and negative numbers. @default "text" */
  type?: InputType;
  config?: {
    /** Button that shows the text of a password field. @default true */
    passwordToggle?: boolean;
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
}

export default IProps;
