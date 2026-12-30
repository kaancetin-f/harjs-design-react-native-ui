import type { Option } from "../../../../libs/infrastructure/types";
import type InputProps from "../IProps";

interface IProps extends Omit<InputProps, "type" | "value" | "defaultValue" | "onChangeText" | "upperCase" | "children"> {
  /** Country codes. The `value` of an option is the code, such as `"+90"`. */
  options?: Option[];
  /** `option` is the selected country code and `value` the number. */
  values: { option?: string; value?: string | number };
  /** Called with the digits of the number. */
  onChangeText?: (digits: string) => void;
  onSelected?: (option: Option | undefined) => void;
}

export default IProps;
