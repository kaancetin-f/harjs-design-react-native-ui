import React, { useState } from "react";
import type { ReactElement } from "react";
import { Pressable, TextInput, View } from "react-native";
import type { StyleProp, TextInputProps, TextStyle } from "react-native";
import type IProps from "./IProps";
import type { IIconSlotProps, InputType } from "./IProps";
import { space } from "../../../assets/tokens/primitives";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import InputEN from "../../../libs/core/application/locales/input/en";
import InputTR from "../../../libs/core/application/locales/input/tr";
import type { IChildrenProps } from "../../../libs/infrastructure/types/IGlobalProps";
import Action from "./Action";
import Addon from "./Addon";
import Field, { isRequired } from "./Field";
import { convertToUpperCase } from "./helpers";
import useStyles, { FIELD_SIZE } from "./styles";

const TYPES: Record<InputType, TextInputProps> = {
  text: {},
  password: { secureTextEntry: true, autoCapitalize: "none", autoCorrect: false },
  number: { inputMode: "numeric" },
  email: { inputMode: "email", autoCapitalize: "none", autoCorrect: false, autoComplete: "email" },
  tel: { inputMode: "tel", autoComplete: "tel" },
  url: { inputMode: "url", autoCapitalize: "none", autoCorrect: false },
};

export const AddonBefore: React.FC<IChildrenProps> = ({ children }) => <>{children}</>;
export const AddonAfter: React.FC<IChildrenProps> = ({ children }) => <>{children}</>;
export const IconSlot: React.FC<IIconSlotProps> = ({ children, onPress, accessibilityLabel }) => {
  // hooks
  const styles = useStyles();

  if (!onPress) return <View style={styles.icon}>{children}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={space[12]}
      onPress={onPress}
      style={styles.icon}
    >
      {children}
    </Pressable>
  );
};

AddonBefore.displayName = "Input.AddonBefore";
AddonAfter.displayName = "Input.AddonAfter";
IconSlot.displayName = "Input.Icon";

const BaseInput: React.FC<IProps> = ({
  children,
  type = "text",
  variant,
  color,
  border = { radius: "4" },
  size = "md",
  upperCase,
  validation,
  label,
  required,
  placeholder,
  disabled = false,
  value,
  defaultValue = "",
  onChangeText,
  onFocus,
  onBlur,
  editable = true,
  config,
  style,
  ...attributes
}) => {
  // states
  const [focused, setFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const t = useLocale(config?.locale, InputTR, InputEN);
  const [text, setText] = useControlled(value, defaultValue, onChangeText);

  // variables
  const metrics = FIELD_SIZE[size];
  const hasPasswordToggle = type === "password" && config?.passwordToggle !== false;
  const mark = isRequired({ required, validation });
  const slots = React.Children.toArray(children).filter((child): child is ReactElement<IIconSlotProps> =>
    React.isValidElement(child),
  );
  const slotsOf = (component: React.ElementType) => slots.filter((slot) => slot.type === component);
  const icons = slotsOf(IconSlot);
  const renderAddon = (side: "before" | "after") => {
    const addons = slotsOf(side === "before" ? AddonBefore : AddonAfter);
    if (addons.length === 0) return undefined;
    return addons.map((addon, index) => (
      <Addon key={addon.key ?? index} side={side} size={size} border={border}>
        {addon.props.children}
      </Addon>
    ));
  };

  // refs
  const _inputStyle: StyleProp<TextStyle>[] = [styles.input, metrics.text];
  if (disabled) _inputStyle.push(styles.disabledText);

  // methods
  const handleChange = (next: string) => {
    const typed = type === "number" ? next.replace(/\D/g, "") : next;
    setText(upperCase ? convertToUpperCase(typed) : typed);
  };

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
      before={renderAddon("before")}
      after={renderAddon("after")}
      start={icons.filter((icon) => icon.props.position === "start")}
      end={
        <>
          {icons.filter((icon) => icon.props.position === "end")}
          {hasPasswordToggle ? (
            <Action
              icon={passwordVisible ? "EyeSlash" : "Eye"}
              disabled={disabled}
              accessibilityLabel={t(passwordVisible ? "Input.Password.Hide" : "Input.Password.Show")}
              onPress={() => setPasswordVisible((visible) => !visible)}
            />
          ) : null}
        </>
      }
      style={style}
    >
      <TextInput
        accessibilityLabel={label ?? placeholder}
        accessibilityState={{ disabled }}
        keyboardAppearance={theme.mode}
        selectionColor={theme.color.borderFocus}
        {...TYPES[type]}
        {...attributes}
        secureTextEntry={type === "password" ? !passwordVisible : attributes.secureTextEntry}
        editable={editable && !disabled}
        value={text}
        placeholder={!label && placeholder && mark ? `${placeholder} *` : placeholder}
        placeholderTextColor={disabled ? theme.color.textDisabled : theme.color.textTertiary}
        onChangeText={handleChange}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[_inputStyle, { minHeight: metrics.height - space[2] }]}
      />
    </Field>
  );
};

BaseInput.displayName = "Input";
export default BaseInput;
