import type { Ref } from "react";
import type { PressableInstance, PressableProps, StyleProp, ViewStyle } from "react-native";
import type { FieldProps } from "../input/Field";

export type DateRangeValue = { start: string; end: string };

export interface IMultiple {
  /** Selects a start and an end. */
  multiple: true;
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onChange?: (value: DateRangeValue) => void;
}

export interface ISingle {
  multiple?: false;
  /** ISO text such as `"2026-03-05T14:30:00.000Z"`, or `"14:30"` with `isOnlyClock`. The time zone is ignored. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

type Props = {
  ref?: Ref<PressableInstance>;
  /** Earliest value that can be selected, in the same form as `value`. */
  min?: string;
  readOnly?: boolean;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
    /** Shows shortcuts such as Today and This month. @default true */
    isShortcutButtons?: boolean;
    /** Selects a time as well. */
    isClock?: boolean;
    /** Selects only a time. */
    isOnlyClock?: boolean;
    step?: { minutes?: number };
  };
  style?: StyleProp<ViewStyle>;
} & (IMultiple | ISingle) &
  FieldProps &
  Omit<PressableProps, "children" | "style" | "disabled" | "ref" | "onPress">;

export default Props;
