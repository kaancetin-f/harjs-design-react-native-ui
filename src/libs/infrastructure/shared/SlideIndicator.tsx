import React, { useEffect, useState } from "react";
import type { LayoutRectangle, StyleProp, ViewStyle } from "react-native";
import Animated, { cubicBezier, useReducedMotion } from "react-native-reanimated";
import type { CSSTransitionProperties } from "react-native-reanimated";
import { duration, ease } from "../../../assets/tokens/scale";

type SlideIndicatorProps = { rect: Partial<LayoutRectangle>; style?: StyleProp<ViewStyle> };

const transition: CSSTransitionProperties = {
  transitionProperty: ["left", "top", "width", "height"],
  transitionDuration: duration[200],
  transitionTimingFunction: cubicBezier(...ease.emphasized),
};

/** Seçili öğenin ölçüsüne kayan gösterge (Tabs, Segmented Control). */
const SlideIndicator: React.FC<SlideIndicatorProps> = ({ rect, style }) => {
  // states
  const [placed, setPlaced] = useState(false);

  // hooks
  const reducedMotion = useReducedMotion();

  // variables
  const { x: left, y: top, width, height } = rect;

  // useEffects
  // İlk yerleşim geçişsizdir; sonraki seçimler kayarak gelir
  useEffect(() => {
    const frame = requestAnimationFrame(() => setPlaced(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Animated.View
      aria-hidden
      pointerEvents="none"
      style={[
        { position: "absolute" },
        style,
        { left, top, width, height },
        placed && !reducedMotion ? transition : undefined,
      ]}
    />
  );
};

SlideIndicator.displayName = "SlideIndicator";
export default SlideIndicator;
