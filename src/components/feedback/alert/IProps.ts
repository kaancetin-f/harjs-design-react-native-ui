import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { Status } from "../../../libs/infrastructure/types";
import type {
  IBorderProps,
  IChildrenProps,
  IIconProps,
  IVariantProps,
} from "../../../libs/infrastructure/types/IGlobalProps";

export type AlertMessage = string | AlertMessage[];

export type AlertBarSide = "start" | "end" | "top" | "bottom";
export type AlertBarSize = "2" | "3" | "4";

interface IProps
  extends IChildrenProps, IVariantProps, IBorderProps, IIconProps, Omit<ViewProps, "children" | "style"> {
  status?: Extract<Status, "information" | "success" | "warning" | "danger">;
  heading?: string;
  /** Text, or a list of messages; nested lists are indented. */
  message?: AlertMessage;
  /** Words to highlight in the message. */
  emphasize?: string[];
  config?: {
    /** Colored line on one edge. `true` draws 3 points at the start. */
    bar?: boolean | { side?: AlertBarSide; size?: AlertBarSize };
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
