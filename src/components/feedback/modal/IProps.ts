import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { Sizes } from "../../../libs/infrastructure/types";
import type { IBorderProps, IChildrenProps } from "../../../libs/infrastructure/types/IGlobalProps";
import type IPopoverProps from "../popover/IProps";

export type ModalSize = Sizes | "full";

interface IProps extends IChildrenProps, IBorderProps, Omit<ViewProps, "children" | "style"> {
  open: {
    get: boolean;
    set: Dispatch<SetStateAction<boolean>>;
  };
  title?: string;
  description?: string;
  /** Row of buttons under the content. */
  footer?: ReactNode;
  /** Width on tablets; on phones every size but `full` fills the width. @default "lg" */
  size?: ModalSize;
  /** Asks before closing: the popover opens from the close button. */
  closePopover?: Omit<IPopoverProps, "children">;
  onClose?: () => void;
  disableCloseOnBackdrop?: boolean;
  /** Ignores the Android back button. */
  disableCloseOnBack?: boolean;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
    /** Removes the padding and the scroll view around the content. */
    freeContent?: boolean;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
