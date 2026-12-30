import React, { useEffect, useState } from "react";
import { Animated } from "react-native";
import type { LayoutRectangle, StyleProp, ViewStyle } from "react-native";
import { duration, ease } from "../../../assets/tokens/scale";
import useReducedMotion from "../../core/application/hooks/useReducedMotion";
import useTransition from "../../core/application/hooks/useTransition";

type SlideIndicatorProps = { rect: Partial<LayoutRectangle>; style?: StyleProp<ViewStyle> };

/** Seçili öğenin ölçüsüne kayan gösterge (Tabs, Segmented Control). */
const SlideIndicator: React.FC<SlideIndicatorProps> = ({ rect, style }) => {
  // states
  const [placed, setPlaced] = useState(false);

  // hooks
  const reducedMotion = useReducedMotion();
  const options = {
    duration: duration[200],
    curve: ease.emphasized,
    animated: placed && !reducedMotion,
    native: false,
  };
  const left = useTransition(rect.x ?? 0, options);
  const top = useTransition(rect.y ?? 0, options);
  const width = useTransition(rect.width ?? 0, options);
  const height = useTransition(rect.height ?? 0, options);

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
        // Verilmeyen kenarı `style` belirler
        rect.x === undefined ? undefined : { left },
        rect.y === undefined ? undefined : { top },
        rect.width === undefined ? undefined : { width },
        rect.height === undefined ? undefined : { height },
      ]}
    />
  );
};

SlideIndicator.displayName = "SlideIndicator";
export default SlideIndicator;
