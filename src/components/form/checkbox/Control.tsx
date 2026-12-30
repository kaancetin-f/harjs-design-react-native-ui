import React from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { cubicBezier, useReducedMotion } from "react-native-reanimated";
import type { CSSTransitionProperties } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { radius } from "../../../assets/tokens/primitives";
import { duration, ease } from "../../../assets/tokens/scale";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import type { BorderRadiuses, Color, Variants } from "../../../libs/infrastructure/types";
import { choiceColors } from "./helpers";
import { CHECK_PATH, MINUS_PATH } from "./paths";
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

const EASING = cubicBezier(...ease.emphasized);

const pressTransition: CSSTransitionProperties = {
  transitionProperty: ["transform"],
  transitionDuration: duration[160],
  transitionTimingFunction: EASING,
};
const drawTransition: CSSTransitionProperties = {
  transitionProperty: ["width"],
  transitionDuration: duration[260],
  transitionDelay: duration[40],
  transitionTimingFunction: EASING,
};
const dotTransition: CSSTransitionProperties = {
  transitionProperty: ["transform"],
  transitionDuration: duration[180],
  transitionTimingFunction: EASING,
};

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

  // refs
  const _boxStyle: StyleProp<ViewStyle>[] = [
    styles.box,
    {
      width: metrics.box,
      height: metrics.box,
      borderRadius: type === "radio" ? radius.full : radius[corner],
      backgroundColor: colors.background,
      borderColor: colors.border,
      transform: [{ scale: pressed && !disabled && !reducedMotion ? 0.9 : 1 }],
    },
  ];
  if (variant === "dashed") _boxStyle.push(styles.dashed);
  if (disabled && selected) _boxStyle.push(styles.disabled);
  _boxStyle.push(style);

  return (
    <Animated.View style={[_boxStyle, reducedMotion ? undefined : pressTransition]}>
      {type === "radio" ? (
        <Animated.View
          style={[
            styles.dot,
            { backgroundColor: markColor ?? colors.mark, transform: [{ scale: checked ? 1 : 0 }] },
            reducedMotion ? undefined : dotTransition,
          ]}
        />
      ) : (
        // İşaret soldan sağa açılır; kapanırken renk hemen kaybolduğu için geçiş görünmez
        <View style={{ height: metrics.mark, width: metrics.mark }}>
          <Animated.View
            style={[
              styles.mark,
              { height: metrics.mark, width: selected ? metrics.mark : 0 },
              checked && !disabled && !reducedMotion ? drawTransition : undefined,
            ]}
          >
            <Svg viewBox="0 0 256 256" width={metrics.mark} height={metrics.mark}>
              <Path d={partial ? MINUS_PATH : CHECK_PATH} fill={markColor ?? colors.mark} />
            </Svg>
          </Animated.View>
        </View>
      )}
    </Animated.View>
  );
};

Control.displayName = "Checkbox.Control";
export default Control;
