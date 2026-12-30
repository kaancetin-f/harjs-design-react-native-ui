import React, { useState } from "react";
import { Animated } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import useLoop from "../../core/application/hooks/useLoop";
import type { Curve } from "../../core/application/hooks/useTransition";

type ShineProps = {
  /** Parlamanın başladığı ve bittiği yer; kendi genişliğinin katıdır. */
  range: readonly [from: number, to: number];
  duration: number;
  curve: Curve;
  style?: StyleProp<ViewStyle>;
};

/** Yüzeyin üstünden soldan sağa sürekli geçen parlama (Skeleton, Progress). */
const Shine: React.FC<ShineProps> = ({ range, duration, curve, style }) => {
  // states
  const [width, setWidth] = useState(0);

  // hooks
  const progress = useLoop(duration, curve, width > 0);

  return (
    <Animated.View
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      style={[
        style,
        {
          // Genişlik ölçülene kadar yeri bilinmez
          opacity: width > 0 ? 1 : 0,
          transform: [
            {
              translateX: progress.interpolate({ inputRange: [0, 1], outputRange: range.map((step) => step * width) }),
            },
          ],
        },
      ]}
    />
  );
};

Shine.displayName = "Shine";
export default Shine;
