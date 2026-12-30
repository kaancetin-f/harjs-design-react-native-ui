import type { ReactNode, Ref } from "react";
import type { StyleProp, TextInputInstance, TextInputProps, ViewStyle } from "react-native";
import type { IDisabledProps } from "../../../libs/infrastructure/types/IGlobalProps";

export type SearchFieldSize = "sm" | "md" | "lg";

interface IProps
  extends IDisabledProps, Omit<TextInputProps, "children" | "style" | "ref" | "onChange" | "onChangeText" | "multiline"> {
  ref?: Ref<TextInputInstance>;
  /** Heights 44, 52 and 60. @default "md" */
  size?: SearchFieldSize;
  onChange?: (value: string) => void;
  /** Called when the clear button is pressed. The field keeps the focus. */
  onClear?: () => void;
  /** Shown instead of the magnifying glass. */
  icon?: ReactNode;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
