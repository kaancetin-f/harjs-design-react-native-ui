import type { ViewProps } from "react-native";
import type { ISizeProps, IStatusProps } from "../../../libs/infrastructure/types/IGlobalProps";

interface IProps extends ISizeProps, IStatusProps, Omit<ViewProps, "children"> {
  /**
   * Accessible name announced to screen readers. Not shown visually.
   * Defaults to `"Loading"`. Pass an empty string to make the spinner decorative.
   */
  label?: string;
}

export default IProps;
