import type { Dispatch, SetStateAction } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { DrawerPlacement, DrawerSizes, StepProps } from "../../../libs/infrastructure/types";
import type { StepsValidation } from "../steps/useSteps";

interface IProps<TData extends object = object> extends Omit<ViewProps, "children" | "style"> {
  /** State of the form. The content of each step gets it in its `data` prop. */
  data: { get: Partial<TData>; set: Dispatch<SetStateAction<Partial<TData>>> };
  title?: string;
  description?: string;
  steps: StepProps[];
  currentStep?: number;
  onChange?: (currentStep: number) => void;
  /** Called when the last step is completed. */
  onCompleted?: () => void;
  /**
   * Checks the step before moving forward. `step` of a rule is the number of its step, starting at 1. The content
   * gets the messages in its `errors` prop.
   */
  validation?: StepsValidation<TData>;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
  style?: StyleProp<ViewStyle>;
}

/** Wizard inside a Drawer. */
export interface IWizardDrawerProps<TData extends object = object> extends IProps<TData> {
  open: { get: boolean; set: Dispatch<SetStateAction<boolean>> };
  /** @default "bottom" */
  placement?: DrawerPlacement;
  /** @default "full" */
  size?: DrawerSizes;
}

export default IProps;
