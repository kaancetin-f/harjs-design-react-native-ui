import type InputProps from "../IProps";

interface IProps extends Omit<InputProps, "type" | "value" | "defaultValue" | "onChangeText" | "upperCase"> {
  value?: string | number;
  defaultValue?: string | number;
  /** Called with a dot as the decimal separator, such as `"1234.5"`. */
  onChangeText?: (value: string) => void;
  /** Sets the decimal separator. @default "tr-TR" */
  locale?: Intl.LocalesArgument;
}

export default IProps;
