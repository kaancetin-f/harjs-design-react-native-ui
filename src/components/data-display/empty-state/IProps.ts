import type { ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";

export type EmptyStateIllustration = "inbox" | "search";

interface IProps extends Omit<ViewProps, "children" | "style"> {
  /** A built-in drawing or your own element; `null` hides it. @default "inbox" */
  illustration?: EmptyStateIllustration | ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  /** Usually a Button. */
  action?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
