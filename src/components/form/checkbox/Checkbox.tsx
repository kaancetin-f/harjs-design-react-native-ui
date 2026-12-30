import React, { useContext } from "react";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import Choice from "./Choice";
import { CheckboxGroupContext } from "./group/context";
import type Props from "./Props";

const Checkbox: React.FC<Props> = ({ checked, defaultChecked = false, onChange, ...props }) => {
  // hooks
  const { invalid, ...shared } = useContext(CheckboxGroupContext);
  const [current, setCurrent] = useControlled(checked, defaultChecked, onChange);

  return (
    <Choice
      {...shared}
      {...props}
      type="checkbox"
      invalid={invalid}
      checked={current}
      onPress={() => setCurrent(!current)}
    />
  );
};

Checkbox.displayName = "Checkbox";
export default Checkbox;
