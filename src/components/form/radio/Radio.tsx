import React from "react";
import Choice from "../checkbox/Choice";
import { useRadio } from "./group/context";
import type IProps from "./IProps";

const Radio: React.FC<IProps> = ({ value, checked, defaultChecked, onChange, ...props }) => {
  // hooks
  const { shared, isChecked, select } = useRadio({ value, checked, defaultChecked, onChange });

  return <Choice {...shared} {...props} type="radio" checked={isChecked} onPress={select} />;
};

Radio.displayName = "Radio";
export default Radio;
