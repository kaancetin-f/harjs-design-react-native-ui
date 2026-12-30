import React, { useState } from "react";
import type IProps from "./IProps";
import useCleared from "../../../../libs/core/application/hooks/useCleared";
import BaseInput from "../BaseInput";
import { formatTyped, getSeparators } from "../helpers";

const FormattedDecimal: React.FC<IProps> = ({
  value,
  defaultValue,
  onChangeText,
  locale = "tr-TR",
  digits,
  onBlur,
  ...attributes
}) => {
  // variables
  const separators = getSeparators(locale);
  const maximum = digits?.maximum ?? 2;
  const formatter = new Intl.NumberFormat(locale, {
    minimumFractionDigits: Math.min(digits?.minimum ?? 0, maximum),
    maximumFractionDigits: maximum,
  });
  const format = (raw: string | number | undefined) =>
    raw === undefined || raw === "" || !Number.isFinite(Number(raw)) ? "" : formatter.format(Number(raw));

  // states
  const [text, setText] = useState(format(value ?? defaultValue));

  // hooks
  useCleared(value, () => setText(format(defaultValue)));

  // variables
  const raw = formatTyped(text, separators, maximum).raw;
  const isEcho = value === undefined || String(value) === raw || (raw !== "" && value !== "" && Number(value) === Number(raw));
  const shown = isEcho ? text : format(value);

  return (
    <BaseInput
      inputMode="decimal"
      {...attributes}
      value={shown}
      onChangeText={(typed) => {
        const next = formatTyped(typed, separators, maximum);
        setText(next.text);
        onChangeText?.(next.raw);
      }}
      onBlur={(event) => {
        setText(format(formatTyped(shown, separators, maximum).raw));
        onBlur?.(event);
      }}
    />
  );
};

FormattedDecimal.displayName = "Input.FormattedDecimal";
export default FormattedDecimal;
