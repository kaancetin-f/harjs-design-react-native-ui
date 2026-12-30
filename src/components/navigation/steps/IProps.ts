import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { Color, StepProps } from "../../../libs/infrastructure/types";
import type { IChildrenProps } from "../../../libs/infrastructure/types/IGlobalProps";
import type { StepsValidation } from "./useSteps";

/** Colors of the markers and lines: a palette color, or any color value. */
export type StepsTheme = {
  current?: Color | (string & {});
  completed?: Color | (string & {});
  pending?: Color | (string & {});
};

/** `children` are shown between the back and next buttons. */
interface IProps<TData extends object = object> extends IChildrenProps, Omit<ViewProps, "children" | "style"> {
  steps: StepProps[];
  currentStep?: number;
  onChange?: (currentStep: number) => void;
  /**
   * Checks the step before moving forward. `step` of a rule is the number of its step, starting at 1. The content
   * gets the messages in its `errors` prop.
   */
  validation?: StepsValidation<TData>;
  /** `vertical` lists the steps one below another. @default "horizontal" */
  variant?: "horizontal" | "vertical";
  config?: {
    /** Hides the buttons and blocks the steps; the app moves them with `currentStep`. */
    isAutomatic?: boolean;
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
    theme?: StepsTheme;
    /** Shows only the current step with a progress line. Useful when there are many steps. */
    header?: boolean;
  };
  labels?: { back?: string; next?: string; step?: string };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
