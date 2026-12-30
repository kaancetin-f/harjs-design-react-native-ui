import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import type { IChildrenProps } from "../../../libs/infrastructure/types/IGlobalProps";

/** `children` is the element that opens the panel. */
interface IProps extends IChildrenProps {
  title?: string;
  message?: string;
  content?: ReactNode;
  /** Adds two buttons to the panel and is called with the answer. */
  onConfirm?: (confirm: boolean) => void;
  /** Stretches the trigger to the width of its parent. */
  fullWidth?: boolean;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
    buttons?: { okay?: string; cancel?: string };
  };
  /** Style of the panel. */
  style?: StyleProp<ViewStyle>;
}

export default IProps;
