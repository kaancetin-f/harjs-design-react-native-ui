import type { ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";

export type AccordionIndicator = "chevron" | "plus" | "plus-minus" | "chevron-close";

export interface IAccordionItem {
  key: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

interface IProps extends Omit<ViewProps, "children" | "style"> {
  items: IAccordionItem[];
  /** Lets several items stay open at once. @default true */
  multiple?: boolean;
  /** Keys of the open items; makes the component controlled. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  config?: {
    /** @default "chevron" */
    indicator?: AccordionIndicator;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
