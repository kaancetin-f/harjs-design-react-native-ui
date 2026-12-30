import React, { useImperativeHandle, useRef, useState } from "react";
import { TextInput, View } from "react-native";
import type { StyleProp, TextInputInstance, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { stroke } from "../../../assets/tokens/primitives";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useLocale from "../../../libs/core/application/hooks/useLocale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import SearchFieldEN from "../../../libs/core/application/locales/search-field/en";
import SearchFieldTR from "../../../libs/core/application/locales/search-field/tr";
import { Icon } from "../../icons";
import Action from "../input/Action";
import useStyles, { SEARCH_SIZE } from "./styles";

const SearchField: React.FC<IProps> = ({
  ref,
  size = "md",
  value,
  defaultValue = "",
  onChange,
  onClear,
  icon,
  disabled = false,
  config,
  onFocus,
  onBlur,
  style,
  ...attributes
}) => {
  // states
  const [focused, setFocused] = useState(false);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const t = useLocale(config?.locale, SearchFieldTR, SearchFieldEN);
  const [text, setText] = useControlled(value, defaultValue, onChange);

  // variables
  const metrics = SEARCH_SIZE[size];
  const iconColor = disabled
    ? theme.color.iconDisabled
    : text
      ? theme.color.iconSecondary
      : theme.color.iconTertiary;

  // refs
  const _input = useRef<TextInputInstance>(null);
  useImperativeHandle(ref, () => _input.current as TextInputInstance);

  const _fieldStyle: StyleProp<ViewStyle>[] = [
    styles.root,
    { minHeight: metrics.height, paddingHorizontal: metrics.px },
  ];
  if (focused) _fieldStyle.push(styles.focused);
  if (disabled) _fieldStyle.push(styles.disabled);
  _fieldStyle.push(style);

  // methods
  const handleClear = () => {
    setText("");
    onClear?.();
    _input.current?.focus();
  };

  return (
    <View accessibilityRole="search" style={_fieldStyle}>
      <GraphicContext.Provider value={{ color: iconColor, size: metrics.icon }}>
        {icon ?? <Icon icon="MagnifyingGlass" />}
        <TextInput
          accessibilityLabel={attributes.placeholder ?? t("SearchField.Label")}
          accessibilityState={{ disabled }}
          inputMode="search"
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardAppearance={theme.mode}
          selectionColor={theme.color.borderFocus}
          placeholderTextColor={disabled ? theme.color.textDisabled : theme.color.textSecondary}
          {...attributes}
          ref={_input}
          editable={!disabled}
          value={text}
          onChangeText={setText}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            styles.input,
            { minHeight: metrics.height - stroke[1] * 2 },
            disabled ? styles.disabledText : undefined,
          ]}
        />
        {text && !disabled ? (
          <Action icon="X" size={metrics.icon} accessibilityLabel={t("SearchField.Clear")} onPress={handleClear} />
        ) : null}
      </GraphicContext.Provider>
    </View>
  );
};

SearchField.displayName = "SearchField";
export default SearchField;
