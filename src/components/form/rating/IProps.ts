import type { ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { Sizes } from "../../../libs/infrastructure/types";
import type { IColorProps, IDisabledProps, IValidationProps } from "../../../libs/infrastructure/types/IGlobalProps";
import type { RatingHighlight } from "./helpers";

export type { RatingHighlight };

export type RatingSize = Extract<Sizes, "xs" | "sm" | "md" | "lg">;

/** Missing texts come from the `config.locale` language. */
export interface IRatingTexts {
  /** Name of a value read by the screen reader. */
  value?: (value: number, count: number) => string;
}

export interface IRatingConfig {
  /** Number of items, which is also the highest rating. */
  count?: number;
  /** Allows half ratings. */
  half?: boolean;
  /** Tapping the selected value again resets the rating to 0. */
  clear?: boolean;
  /** Icon or emoji used instead of the star. A function returns an icon per item; `item` starts at 1. */
  icon?: ReactNode | ((item: number) => ReactNode);
  /** `fill` fills every item up to the value, `single` fills only the selected one. */
  highlight?: RatingHighlight;
  texts?: IRatingTexts;
  locale?: Intl.LocalesArgument;
}

interface IProps extends IColorProps, IDisabledProps, IValidationProps, Omit<ViewProps, "children" | "style"> {
  /** Controlled value; 0 means not rated. */
  value?: number;
  /** Initial value when uncontrolled. */
  defaultValue?: number;
  onChange?: (value: number) => void;
  label?: string;
  /** Text under the items. */
  description?: string;
  size?: RatingSize;
  /** Only shows the rating. Values such as 4.3 are filled proportionally. */
  readOnly?: boolean;
  config?: IRatingConfig;
  style?: StyleProp<ViewStyle>;
}

export default IProps;
