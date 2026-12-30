import React, { useState } from "react";
import type { ReactNode } from "react";
import { View } from "react-native";
import type { LayoutChangeEvent } from "react-native";
import Animated, { cubicBezier, useReducedMotion } from "react-native-reanimated";
import { duration, ease } from "../../../assets/tokens/scale";

type CollapseProps = { open: boolean; children: ReactNode };

const transition = {
  transitionProperty: "height",
  transitionDuration: duration[220],
  transitionTimingFunction: cubicBezier(...ease.standard),
} as const;

/** İçeriğini kendi yüksekliğine açıp kapatır. Kapalı içerik ekran okuyucudan da gizlenir. */
const Collapse: React.FC<CollapseProps> = ({ open, children }) => {
  // states
  const [height, setHeight] = useState<number>();

  // hooks
  const reducedMotion = useReducedMotion();

  // methods
  const handleLayout = (event: LayoutChangeEvent) => setHeight(event.nativeEvent.layout.height);

  return (
    <Animated.View
      aria-hidden={!open}
      pointerEvents={open ? "auto" : "none"}
      style={[{ overflow: "hidden", height: open ? height : 0 }, reducedMotion ? undefined : transition]}
    >
      {/* Ölçülene kadar akışta kalır; başta açık olan içerik ilk karede görünür */}
      <View
        onLayout={handleLayout}
        style={open && height === undefined ? undefined : { position: "absolute", top: 0, left: 0, right: 0 }}
      >
        {children}
      </View>
    </Animated.View>
  );
};

Collapse.displayName = "Collapse";
export default Collapse;
