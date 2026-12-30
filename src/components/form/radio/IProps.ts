import type CheckboxProps from "../checkbox/Props";

interface IProps extends Omit<CheckboxProps, "border" | "indeterminate" | "onChange"> {
  /** Value reported by `Radio.Group` when this option is selected. */
  value?: string;
  /** Called when the option becomes selected. */
  onChange?: (checked: true) => void;
}

export default IProps;
