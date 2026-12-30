import type { ReactElement, ReactNode } from "react";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import type { Sizes } from "../../../libs/infrastructure/types";
import type {
  IBorderProps,
  IColorProps,
  IDisabledProps,
  IValidationProps,
  IVariantProps,
} from "../../../libs/infrastructure/types/IGlobalProps";
import type { SliderCollision, SliderOrigin } from "./helpers";

export type { SliderCollision, SliderOrigin };

export type SliderOrientation = "horizontal" | "vertical";
export type SliderSize = Extract<Sizes, "sm" | "md" | "lg">;
export type SliderThumbAlignment = "contain" | "center";

export interface ISliderMark {
  value: number;
  label?: ReactNode;
}

export interface ISliderThumb {
  /** `contain` keeps the thumb inside the track, `center` lets half of it overflow at the ends. */
  alignment?: SliderThumbAlignment;
  /** What a dragged thumb does at its neighbor: stop, push it or swap with it. */
  collision?: SliderCollision;
  /** Minimum number of steps between thumbs. */
  minSteps?: number;
  /** Icon inside the thumb. A function receives the index of the thumb, starting at 0. */
  icon?: ReactElement | ((index: number) => ReactElement);
  /** Shows the value in a bubble while dragging. */
  tooltip?: boolean;
}

/** Missing texts come from the `config.locale` language. */
export interface ISliderTexts {
  /** Accessible name of the thumb. `index` starts at 0. */
  thumb?: string | ((index: number) => string);
}

export interface ISliderConfig {
  min?: number;
  max?: number;
  step?: number;
  /** Where the filled part starts for a single value. */
  origin?: SliderOrigin;
  marks?: (number | ISliderMark)[];
  /** Shows the value opposite the label. */
  showValue?: boolean;
  /** Value text that is shown and read by the screen reader. */
  format?: (value: number) => string;
  thumb?: ISliderThumb;
  texts?: ISliderTexts;
  locale?: Intl.LocalesArgument;
}

export interface IMultiple {
  /** Draws a thumb for every value. */
  multiple: true;
  /** Controlled values, in ascending order. */
  value?: number[];
  /** Initial values when uncontrolled. Defaults to `[min, max]`. */
  defaultValue?: number[];
  onChange?: (value: number[]) => void;
  /** Called once when the finger is lifted or after a screen reader step. */
  onChangeEnd?: (value: number[]) => void;
}

export interface ISingle {
  multiple?: false;
  value?: number;
  /** Initial value when uncontrolled. Defaults to `min`. */
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Called once when the finger is lifted or after a screen reader step. */
  onChangeEnd?: (value: number) => void;
}

type Props = {
  label?: string;
  size?: SliderSize;
  orientation?: SliderOrientation;
  readOnly?: boolean;
  config?: ISliderConfig;
  style?: StyleProp<ViewStyle>;
} & (IMultiple | ISingle) &
  IVariantProps &
  IColorProps &
  IBorderProps &
  IValidationProps &
  IDisabledProps &
  Omit<ViewProps, "children" | "style">;

export default Props;
