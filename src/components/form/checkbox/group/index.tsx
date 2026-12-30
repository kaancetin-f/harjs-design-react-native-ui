import React from "react";
import { CheckboxGroupContext } from "./context";
import Layout from "./Layout";
import type Props from "./Props";

const CheckboxGroup: React.FC<Props> = ({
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
  // variables
  const shared = { variant, color, border, size, upperCase, disabled };
  // Verilmeyen ayar öğenin varsayılanını ezmesin
  const value = Object.fromEntries(Object.entries(shared).filter(([, item]) => item !== undefined));

  return (
    <CheckboxGroupContext.Provider value={{ ...value, invalid: Boolean(validation?.text) }}>
      <Layout {...props} validation={validation}>
        {children}
      </Layout>
    </CheckboxGroupContext.Provider>
  );
};

CheckboxGroup.displayName = "Checkbox.Group";
export default CheckboxGroup;
