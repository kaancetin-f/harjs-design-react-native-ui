import BaseInput, { AddonAfter, AddonBefore, IconSlot } from "./BaseInput";
import Decimal from "./decimal/Decimal";
import FormattedDecimal from "./formatted-decimal/FormattedDecimal";
import Phone from "./phone/Phone";
import Pin from "./pin/Pin";
import Tags from "./tags/Tags";
import Textarea from "./textarea/Textarea";

type InputComponent = typeof BaseInput & {
  AddonBefore: typeof AddonBefore;
  AddonAfter: typeof AddonAfter;
  Icon: typeof IconSlot;
  Decimal: typeof Decimal;
  FormattedDecimal: typeof FormattedDecimal;
  Phone: typeof Phone;
  Pin: typeof Pin;
  Tags: typeof Tags;
  Textarea: typeof Textarea;
};

const Input = BaseInput as InputComponent;

Input.AddonBefore = AddonBefore;
Input.AddonAfter = AddonAfter;
Input.Icon = IconSlot;
Input.Decimal = Decimal;
Input.FormattedDecimal = FormattedDecimal;
Input.Phone = Phone;
Input.Pin = Pin;
Input.Tags = Tags;
Input.Textarea = Textarea;

export default Input;
