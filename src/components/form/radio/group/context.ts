import { createContext, useContext, useState } from "react";
import type { ChoiceGroupValue } from "../../checkbox/group/context";
import type RadioProps from "../IProps";

type RadioGroupValue = {
  shared: ChoiceGroupValue;
  value?: string;
  onSelect: (value: string) => void;
};

export const RadioGroupContext = createContext<RadioGroupValue | null>(null);

/** Seçim sırasıyla `checked` prop'undan, grubun değerinden ya da öğenin kendi state'inden okunur. */
export const useRadio = ({
  value,
  checked,
  defaultChecked = false,
  onChange,
}: Pick<RadioProps, "value" | "checked" | "defaultChecked" | "onChange">) => {
  // states
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);

  // hooks
  const group = useContext(RadioGroupContext);

  // variables
  const grouped = group !== null && value !== undefined;
  const isChecked = checked ?? (grouped ? group.value === value : uncontrolled);

  // methods
  const select = () => {
    if (isChecked) return;
    if (grouped) group.onSelect(value);
    else if (checked === undefined) setUncontrolled(true);
    onChange?.(true);
  };

  return { shared: group?.shared ?? {}, isChecked, select };
};
