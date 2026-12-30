import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { IChildrenProps, IValidationProps } from "../../../../libs/infrastructure/types/IGlobalProps";
import type { ChoiceGroupValue } from "./context";

type Props = {
  title?: string;
  /** Number of equal columns. */
  columns?: number;
  /** @default "vertical" */
  orientation?: "horizontal" | "vertical";
  style?: StyleProp<ViewStyle>;
} & IChildrenProps &
  IValidationProps &
  Omit<ChoiceGroupValue, "invalid"> &
  Omit<ViewProps, "children" | "style">;

export default Props;
