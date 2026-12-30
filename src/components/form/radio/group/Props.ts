import type CheckboxGroupProps from "../../checkbox/group/Props";

type Props = {
  /** Controlled value: the `value` of the selected option. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  onChange?: (value: string) => void;
} & CheckboxGroupProps;

export default Props;
