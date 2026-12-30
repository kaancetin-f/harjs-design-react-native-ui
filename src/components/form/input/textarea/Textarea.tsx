import React, { useState } from "react";
import { TextInput } from "react-native";
import type { StyleProp, TextStyle } from "react-native";
import type IProps from "./IProps";
import { space } from "../../../../assets/tokens/primitives";
import useControlled from "../../../../libs/core/application/hooks/useControlled";
import useTheme from "../../../../libs/core/application/hooks/useTheme";
import Field, { isRequired } from "../Field";
import useStyles, { FIELD_SIZE } from "../styles";

const Textarea: React.FC<IProps> = ({
  rows = 4,
  label,
  placeholder,
  required,
  disabled = false,
  variant,
  color,
  border,
  size = "md",
  validation,
  value,
  defaultValue = "",
  onChangeText,
  onFocus,
  onBlur,
  editable = true,
  style,
  ...attributes
}) => {
  // states
  const [focused, setFocused] = useState(false);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const [text, setText] = useControlled(value, defaultValue, onChangeText);

  // variables
  const metrics = FIELD_SIZE[size];
  const mark = isRequired({ required, validation });

  // refs
  const _inputStyle: StyleProp<TextStyle>[] = [
    styles.input,
    styles.multiline,
    metrics.text,
    // Her satır ölçüsü kadar büyür; ekran okuyucu yazı boyutu artınca alan da uzar
    { lineHeight: metrics.lineHeight, minHeight: metrics.lineHeight * rows + space[24], paddingVertical: space[12] },
  ];
  if (disabled) _inputStyle.push(styles.disabledText);

  return (
    <Field
      label={label}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      variant={variant}
      color={color}
      border={border}
      size={size}
      validation={validation}
      filled={text.length > 0}
      focused={focused}
      style={style}
    >
      <TextInput
        accessibilityLabel={label ?? placeholder}
        accessibilityState={{ disabled }}
        keyboardAppearance={theme.mode}
        selectionColor={theme.color.borderFocus}
        {...attributes}
        multiline
        numberOfLines={rows}
        editable={editable && !disabled}
        value={text}
        placeholder={!label && placeholder && mark ? `${placeholder} *` : placeholder}
        placeholderTextColor={disabled ? theme.color.textDisabled : theme.color.textTertiary}
        onChangeText={setText}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={_inputStyle}
      />
    </Field>
  );
};

Textarea.displayName = "Input.Textarea";
export default Textarea;
