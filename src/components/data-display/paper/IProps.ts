import type { ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { IChildrenProps } from "../../../libs/infrastructure/types/IGlobalProps";

export type PaperElevation = 0 | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16 | 24;

interface IProps extends IChildrenProps, Omit<ViewProps, "children" | "style"> {
  title?: string;
  /** Rendered at the end of the header, usually a Button. */
  action?: ReactNode;
  /** Shadow depth. @default 1 */
  elevation?: PaperElevation;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
