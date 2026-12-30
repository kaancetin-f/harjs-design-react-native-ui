import React from "react";
import { Animated } from "react-native";
import { ease } from "../../../assets/tokens/scale";
import useLoop from "../../../libs/core/application/hooks/useLoop";
import useStyles, { PULSE } from "./styles";

const Pulse: React.FC<{ size: number; color: string }> = ({ size, color }) => {
  // hooks
  const styles = useStyles();
  const progress = useLoop(PULSE.duration, ease.linear, true);

  // variables
  const inputRange = [0, PULSE.rest, 1];

  return (
    <Animated.View
      style={[
        styles.pulse,
        {
          width: size,
          height: size,
          backgroundColor: color,
          opacity: progress.interpolate({ inputRange, outputRange: [PULSE.opacity, 0, 0] }),
          transform: [{ scale: progress.interpolate({ inputRange, outputRange: [1, PULSE.scale, PULSE.scale] }) }],
        },
      ]}
    />
  );
};

Pulse.displayName = "Badge.Pulse";
export default Pulse;
