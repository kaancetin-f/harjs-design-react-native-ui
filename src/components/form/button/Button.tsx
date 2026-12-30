import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { GestureResponderEvent, StyleProp, TextStyle, ViewStyle } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import type IProps from "./IProps";
import { radius, space } from "../../../assets/tokens/primitives";
import { TOUCH_TARGET } from "../../../assets/tokens/scale";
import { GraphicContext } from "../../../libs/core/application/contexts/Graphic";
import SpinnerTrack from "../../feedback/spinner/Track";
import { resolveColors, touchSlop } from "./helpers";
import useStyles, { BUTTON_SIZE, labelTracking } from "./styles";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const Button: React.FC<IProps> = ({
  children,
  variant = "filled",
  shape,
  color = "primary",
  border = { radius: "4" },
  size = "md",
  position,
  align = "center",
  fullWidth,
  icon,
  upperCase,
  loading,
  spinner,
  config,
  disabled,
  style,
  onPressIn,
  onPressOut,
  ...attributes
}) => {
  // states
  const [pressed, setPressed] = useState(false);

  // hooks
  const styles = useStyles();
  const reducedMotion = useReducedMotion();

  // variables
  const blocked = Boolean(disabled || loading);
  const active = pressed && !blocked;
  const metrics = BUTTON_SIZE[size];
  const colors = resolveColors(variant, color, styles.roles[color], styles.tones, active);
  const content = React.Children.toArray(children);
  const slop = touchSlop(metrics.height, TOUCH_TARGET);

  // refs
  const _buttonStyle: StyleProp<ViewStyle>[] = [
    styles.root,
    {
      height: metrics.height,
      paddingHorizontal: metrics.px,
      gap: metrics.gap,
      borderRadius: radius[border.radius],
      backgroundColor: colors.background,
      borderColor: colors.border,
    },
  ];
  if (variant === "dashed") _buttonStyle.push(styles.dashed);
  if (align === "left") _buttonStyle.push(styles.alignLeft);
  if (align === "right") _buttonStyle.push(styles.alignRight);
  if (fullWidth) _buttonStyle.push(styles.fullWidth);
  if (shape || content.length === 0) _buttonStyle.push(styles.iconOnly);
  if (shape === "circle") _buttonStyle.push(styles.circle);
  if (position) {
    _buttonStyle.push(styles.absolute);
    position.inset.forEach((side) => _buttonStyle.push({ [side]: space[8] }));
  }
  if (disabled) _buttonStyle.push(styles.disabled);
  if (!reducedMotion) _buttonStyle.push(styles.motion as ViewStyle, active ? styles.pressed : styles.resting);
  _buttonStyle.push(style);

  const _labelStyle: StyleProp<TextStyle>[] = [
    styles.label,
    {
      color: colors.text,
      fontSize: metrics.font,
      lineHeight: metrics.line,
      letterSpacing: labelTracking(metrics.font),
    },
  ];

  // methods
  const handlePressIn = (event: GestureResponderEvent) => {
    setPressed(true);
    onPressIn?.(event);
  };

  const handlePressOut = (event: GestureResponderEvent) => {
    setPressed(false);
    onPressOut?.(event);
  };

  // variables
  // Spinner halkası metin boyundadır, ikon kadar yer kaplar; yükleme başlayınca buton genişliği oynamaz
  const graphic = loading ? (
    <View style={{ width: metrics.icon, height: metrics.icon, alignItems: "center", justifyContent: "center" }}>
      {spinner ?? <SpinnerTrack size={metrics.font} strokeWidth={metrics.font / 8} color={colors.icon} />}
    </View>
  ) : (
    icon?.element
  );
  // React Native metni yalnız <Text> içinde kabul eder; diğer çocuklar olduğu gibi bırakılır
  const label = shape
    ? null
    : content.map((child, index) =>
        typeof child === "string" || typeof child === "number" ? (
          <Text key={`text-${index}`} numberOfLines={1} style={_labelStyle}>
            {upperCase ? String(child).toLocaleUpperCase() : child}
          </Text>
        ) : (
          child
        ),
      );
  // Yalnız ikon görünürken yazılan metin ekran okuyucuya ad olur
  const hiddenText = shape ? content.filter((child) => typeof child === "string" || typeof child === "number") : [];
  const iconAtEnd = !loading && icon?.position === "end";

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={hiddenText.length > 0 ? hiddenText.join("") : undefined}
      hitSlop={slop}
      {...attributes}
      accessibilityState={{ ...attributes.accessibilityState, disabled: blocked, busy: Boolean(loading) }}
      disabled={blocked}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={_buttonStyle}
    >
      <GraphicContext.Provider value={{ color: colors.icon, size: metrics.icon }}>
        {iconAtEnd ? null : graphic}
        {label}
        {iconAtEnd ? graphic : null}
        {loading || iconAtEnd ? null : config?.endIcon}
      </GraphicContext.Provider>
    </AnimatedPressable>
  );
};

Button.displayName = "Button";
export default Button;
