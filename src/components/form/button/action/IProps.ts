import type { ReactElement } from "react";
import type { Color, Icon, Variants } from "../../../../libs/infrastructure/types";
import type IButtonProps from "../IProps";

/** `color`, `upperCase` and `icon` are defaults for the menu items. */
interface IProps extends Pick<IButtonProps, "color" | "size" | "upperCase" | "icon" | "accessibilityLabel" | "style"> {
  children: ReactElement<IButtonProps> | ReactElement<IButtonProps>[];
  title?: string;
  /** Look of the trigger. @default "outlined" */
  variant?: Variants;
  /** Color of the trigger. @default "gray" */
  _color?: Color;
  /** Icon of the trigger; three dots when it is empty. */
  _icon?: Icon;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
}

export default IProps;
