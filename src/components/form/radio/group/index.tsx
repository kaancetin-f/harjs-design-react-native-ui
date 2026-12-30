import React, { useState } from "react";
import useCleared from "../../../../libs/core/application/hooks/useCleared";
import Layout from "../../checkbox/group/Layout";
import { RadioGroupContext } from "./context";
import type Props from "./Props";

const RadioGroup: React.FC<Props> = ({
  value,
  defaultValue,
  onChange,
  variant,
  color,
  border,
  size,
  upperCase,
  disabled,
  validation,
  children,
  ...props
}) => {
  // states
  const [uncontrolled, setUncontrolled] = useState(defaultValue);

  // hooks
  useCleared(value, () => setUncontrolled(defaultValue));

  // variables
  // Verilmeyen ayar öğenin varsayılanını ezmesin
  const shared = Object.fromEntries(
    Object.entries({ variant, color, border, size, upperCase, disabled }).filter(([, item]) => item !== undefined),
  );

  // methods
  const handleSelect = (next: string) => {
    if (value === undefined) setUncontrolled(next);
    onChange?.(next);
  };

  return (
    <RadioGroupContext.Provider
      value={{
        shared: { ...shared, invalid: Boolean(validation?.text) },
        value: value ?? uncontrolled,
        onSelect: handleSelect,
      }}
    >
      <Layout accessibilityRole="radiogroup" {...props} validation={validation}>
        {children}
      </Layout>
    </RadioGroupContext.Provider>
  );
};

RadioGroup.displayName = "Radio.Group";
export default RadioGroup;
