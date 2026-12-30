import React from "react";
import { Animated, Image, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { MARK_IMAGES } from "../../../assets/images";
import { radius } from "../../../assets/tokens/primitives";
import { duration } from "../../../assets/tokens/scale";
import useReducedMotion from "../../../libs/core/application/hooks/useReducedMotion";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import useTransition from "../../../libs/core/application/hooks/useTransition";
import { toImageSource } from "../../../libs/infrastructure/shared/IMAGE";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import type { BorderRadiuses, Color, Variants } from "../../../libs/infrastructure/types";
import { choiceColors } from "./helpers";
import type { CheckboxSize } from "./Props";
import useStyles, { CHOICE_SIZE } from "./styles";

interface IControlProps {
  type: "checkbox" | "radio";
  checked: boolean;
  indeterminate?: boolean;
  pressed?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  variant?: Variants;
  color?: Color;
  size?: CheckboxSize;
  corner?: BorderRadiuses;
  /** İşaretin rengi; dolu kartta zemin beyaz olduğu için kart kendi rengini verir. */
  markColor?: string;
  style?: StyleProp<ViewStyle>;
}

/** Checkbox ve Radio'nun çizilen kutusu. Dokunma ve erişilebilirlik saran bileşendedir. */
const Control: React.FC<IControlProps> = ({
  type,
  checked,
  indeterminate = false,
  pressed = false,
  disabled = false,
  invalid = false,
  variant = "filled",
  color = "primary",
  size = "sm",
  corner = "4",
  markColor,
  style,
}) => {
  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const tones = useTones();
  const reducedMotion = useReducedMotion();

  // variables
  const metrics = CHOICE_SIZE[size];
  const partial = type === "checkbox" && indeterminate && !checked;
  const selected = checked || partial;
  const colors = selected
    ? choiceColors(variant, tones.color[invalid ? "red" : color], pressed && !disabled)
    : {
        background: pressed && !disabled ? theme.color.transparentNeutral12 : theme.color.transparentNeutral0,
        border: invalid
          ? theme.color.borderDanger
          : disabled
            ? theme.color.borderDisabled
            : pressed
              ? theme.color.borderStrong
              : theme.color.borderDefault,
        mark: "transparent",
      };

  // hooks
  const scale = useTransition(pressed && !disabled && !reducedMotion ? 0.9 : 1, {
    duration: duration[160],
    animated: !reducedMotion,
  });
  // İşaret soldan sağa açılır; kapanırken renk hemen kaybolduğu için geçiş uygulanmaz
  const drawn = useTransition(type === "checkbox" && selected ? metrics.mark : 0, {
    duration: duration[260],
    delay: duration[40],
    animated: checked && !disabled && !reducedMotion,
    native: false,
  });
  const dot = useTransition(checked ? 1 : 0, { duration: duration[180], animated: !reducedMotion });

  // refs
  const _boxStyle: StyleProp<ViewStyle>[] = [
    styles.box,
    {
      width: metrics.box,
      height: metrics.box,
      borderRadius: type === "radio" ? radius.full : radius[corner],
      backgroundColor: colors.background,
      borderColor: colors.border,
    },
  ];
  if (variant === "dashed") _boxStyle.push(styles.dashed);
  if (disabled && selected) _boxStyle.push(styles.disabled);
  _boxStyle.push(style);

  return (
    <Animated.View style={[{ transform: [{ scale }] }, _boxStyle]}>
      {type === "radio" ? (
        <Animated.View
          style={[styles.dot, { backgroundColor: markColor ?? colors.mark, transform: [{ scale: dot }] }]}
        />
      ) : (
        <View style={{ height: metrics.mark, width: metrics.mark }}>
          <Animated.View style={[styles.mark, { height: metrics.mark, width: drawn }]}>
            <Image
              aria-hidden
              fadeDuration={0}
              source={toImageSource(partial ? MARK_IMAGES.minus : MARK_IMAGES.check)}
              tintColor={markColor ?? colors.mark}
              style={{ width: metrics.mark, height: metrics.mark }}
            />
          </Animated.View>
        </View>
      )}
    </Animated.View>
  );
};

Control.displayName = "Checkbox.Control";
export default Control;
