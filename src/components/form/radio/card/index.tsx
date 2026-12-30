import React from "react";
import Card from "../../checkbox/card/Card";
import { useRadio } from "../group/context";
import type IProps from "./IProps";

const RadioCard: React.FC<IProps> = ({ value, checked, defaultChecked, onChange, ...props }) => {
  // hooks
  const { shared, isChecked, select } = useRadio({ value, checked, defaultChecked, onChange });
  const { upperCase: _, ...rest } = shared;

  return <Card {...rest} {...props} type="radio" checked={isChecked} onPress={select} />;
};

RadioCard.displayName = "Radio.Card";
export default RadioCard;
