import type { ReactElement } from "react";
import type CheckboxProps from "../Props";

interface IProps extends Omit<CheckboxProps, "label" | "upperCase" | "indeterminate"> {
  title?: string;
  icon?: ReactElement;
  /** Direction of the icon, title and description. */
  orientation?: "horizontal" | "vertical";
}

export default IProps;
