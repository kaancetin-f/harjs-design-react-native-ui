import type { ReactNode, Ref } from "react";
import type { PressableInstance, PressableProps, StyleProp, ViewStyle } from "react-native";
import type { Color, Option, Sizes, Variants } from "../../../libs/infrastructure/types";
import type { FieldProps } from "../input/Field";

export interface IMultiple {
  multiple: true;
  value?: Option[];
  defaultValue?: Option[];
  onChange?: (options: Option[]) => void;
  /** Look of the chips of the selected options. */
  status?: { selected?: { variant?: Variants; color?: Color; size?: Sizes } };
  /** Shows how many options are selected instead of their chips. */
  selectionCount?: boolean;
}

export interface ISingle {
  multiple?: false;
  value?: Option;
  defaultValue?: Option;
  onChange?: (option: Option | undefined) => void;
  status?: never;
  selectionCount?: never;
}

type Props = {
  ref?: Ref<PressableInstance>;
  options: Option[];
  /** Called with the searched text. The options are then not filtered here, so load the matching ones. */
  onSearch?: (searchText: string) => void;
  /** Offers to create an option when none has the searched text. */
  onCreate?: (option: Option) => void;
  readOnly?: boolean;
  /** Content of an option row. Shows `text` by default. */
  renderOption?: (option: Option, selected: boolean) => ReactNode;
  config?: {
    /** Button that clears the selection. @default false */
    clear?: boolean;
    /** Search field above the options. @default true */
    search?: boolean;
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
    /** `hidden` marks the field as invalid without the text. */
    validation?: { text: "visible" | "hidden" };
  };
  style?: StyleProp<ViewStyle>;
} & (IMultiple | ISingle) &
  FieldProps &
  Omit<PressableProps, "children" | "style" | "disabled" | "ref" | "onPress">;

export default Props;
