import type { ReactElement } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type IAvatarProps from "../IProps";
import type { AvatarSize } from "../IProps";

interface IProps extends Omit<ViewProps, "children" | "style"> {
  children: ReactElement<IAvatarProps> | ReactElement<IAvatarProps>[];
  size?: AvatarSize;
  /** Avatars beyond this number are counted in a `+N` avatar. */
  max?: number;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
