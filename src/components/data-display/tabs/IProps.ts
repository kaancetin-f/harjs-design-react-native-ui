import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { TabProps } from "../../../libs/infrastructure/types";

export type TabsVariant = "underline" | "pill" | "segmented" | "folder" | "minimal";
export type TabsOrientation = "horizontal" | "vertical";

interface IProps extends Omit<ViewProps, "children" | "style"> {
  tabs: TabProps[];
  /** Index of the open tab; makes the component controlled. */
  activeTab?: number;
  /** @default 0 */
  defaultActiveTab?: number;
  /** @default "underline" */
  variant?: TabsVariant;
  /** @default "horizontal" */
  orientation?: TabsOrientation;
  onChange?: (currentTab: number) => void;
  onClose?: (closeTab: number) => void;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
