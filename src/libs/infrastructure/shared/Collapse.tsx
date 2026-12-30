import React, { useState } from "react";
import type { ReactNode } from "react";
import { Animated, View } from "react-native";
import type { LayoutChangeEvent } from "react-native";
import { duration, ease } from "../../../assets/tokens/scale";
import useReducedMotion from "../../core/application/hooks/useReducedMotion";
import useTransition from "../../core/application/hooks/useTransition";

type CollapseProps = { open: boolean; children: ReactNode };

/** İçeriğini kendi yüksekliğine açıp kapatır. Kapalı içerik ekran okuyucudan da gizlenir. */
const Collapse: React.FC<CollapseProps> = ({ open, children }) => {
  // states
  const [height, setHeight] = useState<number>();

  // hooks
  const reducedMotion = useReducedMotion();
  const progress = useTransition(open ? 1 : 0, {
    duration: duration[220],
    curve: ease.standard,
    animated: !reducedMotion,
    native: false,
  });

  // variables
  // Ölçülene kadar akışta kalır; başta açık olan içerik ilk karede görünür
  const unmeasured = open && height === undefined;

  // methods
  const handleLayout = (event: LayoutChangeEvent) => setHeight(event.nativeEvent.layout.height);

  return (
    <Animated.View
      aria-hidden={!open}
      pointerEvents={open ? "auto" : "none"}
      style={{
        overflow: "hidden",
        height: unmeasured ? undefined : progress.interpolate({ inputRange: [0, 1], outputRange: [0, height ?? 0] }),
      }}
    >
      <View
        onLayout={handleLayout}
        style={unmeasured ? undefined : { position: "absolute", top: 0, left: 0, right: 0 }}
      >
        {children}
      </View>
    </Animated.View>
  );
};

Collapse.displayName = "Collapse";
export default Collapse;
