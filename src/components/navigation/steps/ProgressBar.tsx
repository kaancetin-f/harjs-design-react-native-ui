import React from "react";
import { Animated } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { duration } from "../../../assets/tokens/scale";
import useReducedMotion from "../../../libs/core/application/hooks/useReducedMotion";
import useTransition from "../../../libs/core/application/hooks/useTransition";

/** Tamamlanan adımların çubuğu (Steps, Wizard). */
const ProgressBar: React.FC<{ percent: number; style?: StyleProp<ViewStyle> }> = ({ percent, style }) => {
  // hooks
  const reducedMotion = useReducedMotion();
  const value = useTransition(percent, { duration: duration[260], animated: !reducedMotion, native: false });

  return (
    <Animated.View
      style={[style, { width: value.interpolate({ inputRange: [0, 100], outputRange: ["0%", "100%"] }) }]}
    />
  );
};

ProgressBar.displayName = "Steps.ProgressBar";
export default ProgressBar;
