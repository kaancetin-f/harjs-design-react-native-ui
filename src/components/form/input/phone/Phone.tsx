import React from "react";
import type IProps from "./IProps";
import useLocale from "../../../../libs/core/application/hooks/useLocale";
import InputEN from "../../../../libs/core/application/locales/input/en";
import InputTR from "../../../../libs/core/application/locales/input/tr";
import PHONE from "../../../../libs/infrastructure/shared/PHONE";
import Select from "../../select";
import BaseInput, { AddonBefore } from "../BaseInput";

const Phone: React.FC<IProps> = ({ options, values, onChangeText, onSelected, config, ...attributes }) => {
  // hooks
  const t = useLocale(config?.locale, InputTR, InputEN);

  // variables
  const selected = options?.find((option) => option.value === values.option);
  const code = String(selected?.value ?? values.option ?? "+90");
  const text = PHONE.FormatByMask(code, String(values.value ?? ""));
  const { variant, color, border, size, disabled, validation } = attributes;

  return (
    <BaseInput
      type="tel"
      {...attributes}
      config={config}
      value={text}
      onChangeText={(next) => onChangeText?.(PHONE.ReadDigits(code, text, next))}
    >
      {options ? (
        <AddonBefore>
          <Select
            accessibilityLabel={t("Input.Phone.Country")}
            options={options}
            value={selected}
            onChange={(option) => onSelected?.(option)}
            variant={variant}
            color={color}
            border={border}
            size={size}
            disabled={disabled}
            validation={validation}
            config={{ locale: config?.locale, validation: { text: "hidden" } }}
          />
        </AddonBefore>
      ) : null}
    </BaseInput>
  );
};

Phone.displayName = "Input.Phone";
export default Phone;
