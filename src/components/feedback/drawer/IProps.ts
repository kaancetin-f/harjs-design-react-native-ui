import type { Dispatch, SetStateAction } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { BorderRadiuses, DrawerPlacement, DrawerSizes, TabProps, ValidationProps } from "../../../libs/infrastructure/types";
import type { IChildrenProps } from "../../../libs/infrastructure/types/IGlobalProps";
import type ITabsProps from "../../data-display/tabs/IProps";

interface IProps<T extends object = object> extends IChildrenProps, Omit<ViewProps, "children" | "style"> {
  open: {
    get: boolean;
    set: Dispatch<SetStateAction<boolean>>;
  };
  title?: string;
  /** Edge the panel slides from. Swiping back toward the edge closes it. @default "right" */
  placement?: DrawerPlacement;
  /** Width of a side drawer. A bottom drawer is as tall as its content; only `full` changes it. @default "sm" */
  size?: DrawerSizes;
  border?: { radius: Exclude<BorderRadiuses, "full"> };
  /** Shown as tabs when there are at least two. */
  tabs?: TabProps[];
  activeTab?: number;
  /** Called with the index of the tab that opens. */
  onChange?: (currentTab: number) => void;
  /** Called with the index of the open tab when the drawer closes. */
  onClose?: (currentTab: number) => void;
  disableCloseOnBackdrop?: boolean;
  /** Ignores the Android back button. */
  disableCloseOnBack?: boolean;
  disableCloseOnSwipe?: boolean;
  /**
   * Checks the form when the drawer closes and keeps it open while a rule fails. The content gets the messages
   * in its `errors` prop. With tabs, `step` of a rule is the number of its tab.
   */
  validation?: { data: T; rules: ValidationProps<T>[] };
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
    /** Removes the padding and the scroll view around the content. */
    freeContent?: boolean;
    tabs?: Pick<ITabsProps, "variant" | "orientation" | "defaultActiveTab" | "config">;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
