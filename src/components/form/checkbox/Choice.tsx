import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { ViewProps } from "react-native";
import { space } from "../../../assets/tokens/primitives";
import ValidationText from "../../../libs/infrastructure/shared/ValidationText";
import Control from "./Control";
import type Props from "./Props";
import useStyles, { CHOICE_HIT_SLOP, CHOICE_SIZE } from "./styles";

type ChoiceProps = {
  type: "checkbox" | "radio";
  checked: boolean;
  invalid?: boolean;
  onPress: () => void;
} & Omit<Props, "checked" | "defaultChecked" | "onChange">;

/** Checkbox ve Radio'nun ortak satırı: kutu, etiket, açıklama ve hata metni. */
const Choice: React.FC<ChoiceProps> = ({
  type,
  checked,
  invalid,
  onPress,
  label,
  description,
  indeterminate = false,
  variant,
  color,
  border,
  size = "sm",
  upperCase,
  validation,
  disabled = false,
  style,
  ...attributes
}) => {
  // states
  const [pressed, setPressed] = useState(false);

  // hooks
  const styles = useStyles();

  // variables
  const metrics = CHOICE_SIZE[size];
  const accessibility: ViewProps = {
    accessibilityRole: type,
    accessibilityState: { checked: indeterminate && !checked ? "mixed" : checked, disabled },
    accessibilityLabel: label,
    accessibilityHint: description,
  };

  return (
    <View style={[styles.root, style]}>
      <Pressable
        hitSlop={CHOICE_HIT_SLOP}
        {...accessibility}
        {...attributes}
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={styles.press}
      >
        <View style={styles.row}>
          <Control
            type={type}
            checked={checked}
            indeterminate={indeterminate}
            pressed={pressed}
            disabled={disabled}
            invalid={invalid || Boolean(validation?.text)}
            variant={variant}
            color={color}
            size={size}
            corner={border?.radius}
          />
          {label ? (
            <Text style={[styles.label, styles.labelType[metrics.text], disabled ? styles.disabledText : undefined]}>
              {upperCase ? label.toLocaleUpperCase() : label}
            </Text>
          ) : null}
        </View>
        {description ? (
          <Text
            style={[
              styles.description,
              styles.labelType[metrics.hint],
              { paddingStart: metrics.box + space[8] },
              disabled ? styles.disabledText : undefined,
            ]}
          >
            {description}
          </Text>
        ) : null}
      </Pressable>
      <ValidationText text={validation?.text} />
    </View>
  );
};

Choice.displayName = "Checkbox.Choice";
export default Choice;
