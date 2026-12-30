import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { ImageSource } from "../../../libs/infrastructure/shared/IMAGE";

export type AvatarSize = "sm" | "md" | "lg";
export type AvatarColor = "gray" | "primary";
export type AvatarStatus = "online" | "away" | "busy";

interface IProps extends Omit<ViewProps, "children" | "style"> {
  /** Photo. Falls back to the initials when it cannot be loaded. */
  src?: ImageSource;
  /** Read by screen readers and used for the initials. */
  name?: string;
  initials?: string;
  size?: AvatarSize;
  color?: AvatarColor;
  status?: AvatarStatus;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
