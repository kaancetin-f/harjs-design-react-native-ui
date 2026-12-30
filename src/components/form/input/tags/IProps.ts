import type { Ref } from "react";
import type { StyleProp, TextInputInstance, TextInputProps, ViewStyle } from "react-native";
import type { InputTagRejection } from "../../../../libs/infrastructure/types";
import type {
  IBorderProps,
  IColorProps,
  IDisabledProps,
  IIconProps,
  ISizeProps,
  IUpperCaseProps,
  IValidationProps,
  IVariantProps,
} from "../../../../libs/infrastructure/types/IGlobalProps";

/** Look of a single tag (Chip). */
export interface ITagAppearance extends IVariantProps, IColorProps, IBorderProps, ISizeProps, IIconProps {}

interface IProps
  extends
    IVariantProps,
    IColorProps,
    IBorderProps,
    ISizeProps,
    IUpperCaseProps,
    IValidationProps,
    IDisabledProps,
    Omit<
      TextInputProps,
      "children" | "style" | "ref" | "value" | "defaultValue" | "onChange" | "onChangeText" | "multiline"
    > {
  ref?: Ref<TextInputInstance>;
  /** Label above the field. Without it the placeholder floats over the border while the field has a value. */
  label?: string;
  required?: boolean;
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  /** Text being typed. */
  inputValue?: string;
  defaultInputValue?: string;
  onInputChange?: (text: string) => void;
  readOnly?: boolean;
  /** Highest number of tags. */
  max?: number;
  /** Changes the text before it is added or saved. Trims it by default. */
  sanitize?: (value: string) => string;
  /** The tag is not added when this returns `false`. `tags` holds the other tags. */
  validate?: (value: string, tags: string[]) => boolean;
  /** Called when a tag is not accepted. */
  onReject?: (rejection: InputTagRejection) => void;
  /** Look of the tags, or a function that sets it for each tag. */
  tag?: ITagAppearance | ((value: string, index: number) => ITagAppearance | undefined);
  config?: {
    /** Adds the tag when typed and splits pasted text. @default "," */
    delimiter?: string | RegExp;
    /** Splits pasted text into tags. @default true */
    paste?: boolean;
    /** Adds or clears the typed text when the field loses focus. It stays by default. */
    blur?: "add" | "clear";
    /** Allows the same tag more than once. @default false */
    duplicates?: boolean;
    /** Allows more tags than `max` and shows the field as invalid. @default false */
    overflow?: boolean;
    /** Edits a tag in place when it is tapped. @default false */
    editable?: boolean;
    /** Button that removes all tags. @default true */
    clear?: boolean;
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
  style?: StyleProp<ViewStyle>;
}

export default IProps;
