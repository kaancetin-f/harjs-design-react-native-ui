import React, { useState } from "react";
import type { ReactNode } from "react";
import { Animated, useWindowDimensions } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { duration } from "../../../assets/tokens/scale";
import useTransition from "../../../libs/core/application/hooks/useTransition";
import type { DrawerPlacement } from "../../../libs/infrastructure/types";

type SlideProps = {
  placement: DrawerPlacement;
  entered: boolean;
  animated: boolean;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** Paneli kendi boyu kadar dışarıdan içeri kaydırır. */
const Slide: React.FC<SlideProps> = ({ placement, entered, animated, style, children }) => {
  // states
  const [box, setBox] = useState<{ width: number; height: number }>();

  // hooks
  const window = useWindowDimensions();
  const progress = useTransition(entered && box ? 1 : 0, { duration: duration[260], animated });

  // variables
  // Ölçülene kadar panel ekran boyu kadar dışarıdadır
  const { width, height } = box ?? window;
  const between = (outside: number) => progress.interpolate({ inputRange: [0, 1], outputRange: [outside, 0] });

  return (
    <Animated.View
      onLayout={({ nativeEvent }) => {
        const { width: boxWidth, height: boxHeight } = nativeEvent.layout;
        setBox({ width: boxWidth, height: boxHeight });
      }}
      style={[
        style,
        {
          transform: [
            placement === "bottom"
              ? { translateY: between(height) }
              : { translateX: between(placement === "left" ? -width : width) },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

Slide.displayName = "Drawer.Slide";
export default Slide;
