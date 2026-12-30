import React, { useState } from "react";
import { Animated, Pressable, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { radius, space, stroke } from "../../../assets/tokens/primitives";
import { duration, ease } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import useColorTransition from "../../../libs/core/application/hooks/useColorTransition";
import useControlled from "../../../libs/core/application/hooks/useControlled";
import useReducedMotion from "../../../libs/core/application/hooks/useReducedMotion";
import useTheme from "../../../libs/core/application/hooks/useTheme";
import useTransition from "../../../libs/core/application/hooks/useTransition";
import COLOR from "../../../libs/infrastructure/shared/COLOR";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import ValidationText from "../../../libs/infrastructure/shared/ValidationText";
import useStyles, { HIT_SLOP, ICON_RATIO, SWITCH_SIZE } from "./styles";

const Switch: React.FC<IProps> = ({
  checked,
  defaultChecked = false,
  onChange,
  label,
  description,
  variant = "filled",
  color = "primary",
  border = { radius: "full" },
  size = "sm",
  upperCase,
  validation,
  icon,
  disabled = false,
  style,
  ...attributes
}) => {
  // states
  const [pressed, setPressed] = useState(false);

  // hooks
  const theme = useTheme();
  const styles = useStyles();
  const tones = useTones();
  const reducedMotion = useReducedMotion();
  const [on, setOn] = useControlled(checked, defaultChecked, onChange);

  // variables
  const metrics = SWITCH_SIZE[size];
  const tone = tones.color[validation?.text ? "red" : color];
  const corner = radius[border.radius];
  const soft = variant === "surface" || variant === "surface-borderless";
  const inset = (metrics.height - metrics.thumb) / 2;
  // Basılıyken başparmak karşı tarafa 2px kayar
  const nudge = pressed && !disabled ? stroke[2] : 0;
  const left = on ? metrics.width - metrics.thumb - inset - nudge : inset + nudge;
  const off = theme.color.backgroundNeutralWeak;
  const background = on
    ? soft
      ? tone.weak
      : pressed && !disabled
        ? tone.solidPressed
        : tone.solid
    : pressed && !disabled
      ? COLOR.Overlay(theme.color.transparentNeutral12, off)
      : off;
  const line = on
    ? variant === "surface"
      ? tone.line
      : "transparent"
    : validation?.text
      ? theme.color.borderDanger
      : "transparent";
  const iconBox = { width: metrics.thumb, height: metrics.thumb };

  // hooks
  const transition = { duration: duration[150], curve: ease.css, animated: !reducedMotion };
  const slide = useTransition(left, transition);
  const tint = useColorTransition(background, transition);

  // refs
  const _trackStyle: StyleProp<ViewStyle>[] = [
    styles.track,
    { width: metrics.width, height: metrics.height, borderRadius: corner },
  ];
  if (disabled) _trackStyle.push(styles.disabled);

  const _handleStyle: StyleProp<ViewStyle>[] = [styles.handle, { ...iconBox, left: 0, borderRadius: corner }];
  if (on && soft) _handleStyle.push({ backgroundColor: tone.solid });

  return (
    <View style={[styles.root, style]}>
      <Pressable
        accessibilityRole="switch"
        accessibilityState={{ checked: on, disabled }}
        accessibilityLabel={label}
        accessibilityHint={description}
        hitSlop={HIT_SLOP}
        {...attributes}
        disabled={disabled}
        onPress={() => setOn(!on)}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={styles.press}
      >
        <View style={styles.row}>
          <Animated.View style={[_trackStyle, { backgroundColor: tint }]}>
            <View style={[styles.line, { borderColor: line, borderRadius: corner }]} />
            <GraphicContext.Provider value={{ color: theme.color.iconOnDark, size: metrics.thumb * ICON_RATIO }}>
              {icon?.checked && on ? <View style={[styles.icon, iconBox, { left: inset }]}>{icon.checked}</View> : null}
              {icon?.unchecked && !on ? (
                <View style={[styles.icon, iconBox, { right: inset }]}>{icon.unchecked}</View>
              ) : null}
            </GraphicContext.Provider>
            <Animated.View style={[_handleStyle, { transform: [{ translateX: slide }] }]} />
          </Animated.View>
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
              { paddingStart: metrics.width + space[8] },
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

Switch.displayName = "Switch";
export default Switch;
