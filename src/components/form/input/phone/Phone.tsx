import React from "react";
import type IProps from "./IProps";
import PHONE from "../../../../libs/infrastructure/shared/PHONE";
import Select from "../../select";
import BaseInput, { AddonBefore } from "../BaseInput";

const Phone: React.FC<IProps> = ({ options, values, onChangeText, onSelected, config, ...attributes }) => {
  // variables
  const selected = options?.find((option) => option.value === values.option);
  const { variant, color, border, size, disabled, validation } = attributes;

  return (
    <BaseInput
      type="tel"
      {...attributes}
      config={config}
      value={PHONE.FormatByMask(String(selected?.value ?? values.option ?? "+90"), String(values.value ?? ""))}
      onChangeText={(text) => onChangeText?.(text.replace(/\D/g, ""))}
    >
      {options ? (
        <AddonBefore>
          <Select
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
