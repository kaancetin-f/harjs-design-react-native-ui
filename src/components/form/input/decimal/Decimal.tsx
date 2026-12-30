import React, { useState } from "react";
import type IProps from "./IProps";
import useCleared from "../../../../libs/core/application/hooks/useCleared";
import BaseInput from "../BaseInput";
import { cleanDecimal, getSeparators } from "../helpers";

const Decimal: React.FC<IProps> = ({ value, defaultValue, onChangeText, locale = "tr-TR", ...attributes }) => {
  // variables
  const { decimal } = getSeparators(locale);
  const localize = (raw: string | number | undefined) => String(raw ?? "").replace(".", decimal);
  const normalize = (local: string) => local.replace(decimal, ".");

  // states
  const [text, setText] = useState(localize(value ?? defaultValue));

  // hooks
  useCleared(value, () => setText(localize(defaultValue)));

  // variables
  // Uygulama değeri farklı biçimde (12.50 yerine 12.5) geri verirse yazılmakta olan metin korunur
  const isEcho = value === undefined || (value !== "" && Number(value) === Number(normalize(text) || NaN));
  const shown = isEcho || String(value) === normalize(text) ? text : localize(value);

  return (
    <BaseInput
      inputMode="decimal"
      {...attributes}
      value={shown}
      onChangeText={(typed) => {
        const next = cleanDecimal(typed, decimal);
        setText(next);
        onChangeText?.(normalize(next));
      }}
    />
  );
};

Decimal.displayName = "Input.Decimal";
export default Decimal;
