import React, { useContext } from "react";
import useControlled from "../../../../libs/core/application/hooks/useControlled";
import { CheckboxGroupContext } from "../group/context";
import Card from "./Card";
import type IProps from "./IProps";

const CheckboxCard: React.FC<IProps> = ({ checked, defaultChecked = false, onChange, ...props }) => {
  // hooks
  const { upperCase: _, ...shared } = useContext(CheckboxGroupContext);
  const [current, setCurrent] = useControlled(checked, defaultChecked, onChange);

  return <Card {...shared} {...props} type="checkbox" checked={current} onPress={() => setCurrent(!current)} />;
};

CheckboxCard.displayName = "Checkbox.Card";
export default CheckboxCard;
