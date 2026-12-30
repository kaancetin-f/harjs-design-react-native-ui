import React, { useState } from "react";
import { Text, TextInput, View } from "react-native";
import type IProps from "./IProps";
import { radius } from "../../../../assets/tokens/primitives";
import useControlled from "../../../../libs/core/application/hooks/useControlled";
import useTheme from "../../../../libs/core/application/hooks/useTheme";
import { useTones } from "../../../../libs/infrastructure/shared/TONES";
import ValidationText from "../../../../libs/infrastructure/shared/ValidationText";
import useStyles, { FIELD_SIZE, fieldColors } from "../styles";

/**
 * Tek kullanımlık kod. Kutular yalnız görünümdür; hepsinin üstünü tek bir metin alanı kaplar. SMS'ten gelen
 * kodun otomatik doldurulması ve yapıştırma böyle çalışır.
 */
const Pin: React.FC<IProps> = ({
  character,
  value,
  defaultValue = "",
  onChangeText,
  onFocus,
  onBlur,
  variant = "outlined",
  color = "gray",
  border = { radius: "4" },
  size = "md",
  validation,
  label,
  placeholder = "○",
  disabled = false,
  secureTextEntry,
  style,
  ...attributes
}) => {
  // states
  const [focused, setFocused] = useState(false);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const tones = useTones();
  const [code, setCode] = useControlled(value, defaultValue, onChangeText);

  // variables
  const metrics = FIELD_SIZE[size];
  const current = Math.min(code.length, character - 1);

  return (
    <View style={[styles.root, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.pins}>
        {Array.from({ length: character }, (_, index) => {
          const digit = code[index];
          const colors = fieldColors(
            variant,
            color,
            { focused: focused && index === current, disabled, invalid: Boolean(validation?.text) },
            tones.color[color],
            theme,
          );
          return (
            <View
              key={index}
              aria-hidden
              style={[
                styles.pin,
                {
                  maxWidth: metrics.height,
                  borderRadius: radius[border.radius],
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  outlineColor: colors.ring,
                },
                variant === "dashed" ? styles.dashed : undefined,
              ]}
            >
              <Text
                style={[
                  styles.value,
                  metrics.text,
                  digit ? undefined : styles.placeholder,
                  disabled ? styles.disabledText : undefined,
                ]}
              >
                {digit ? (secureTextEntry ? "•" : digit) : focused && index === current ? "" : placeholder}
              </Text>
            </View>
          );
        })}
        <TextInput
          accessibilityLabel={label}
          accessibilityState={{ disabled }}
          inputMode="numeric"
          autoComplete="one-time-code"
          keyboardAppearance={theme.mode}
          caretHidden
          {...attributes}
          editable={!disabled}
          maxLength={character}
          value={code}
          onChangeText={(text) => setCode(text.replace(/\D/g, "").slice(0, character))}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={styles.pinInput}
        />
      </View>
      <ValidationText text={validation?.text} />
    </View>
  );
};

Pin.displayName = "Input.Pin";
export default Pin;
