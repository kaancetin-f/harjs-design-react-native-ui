import React from "react";
import { Animated } from "react-native";
import type { StyleProp, ViewProps, ViewStyle } from "react-native";
import useTransition from "../../core/application/hooks/useTransition";
import type { Curve } from "../../core/application/hooks/useTransition";
import { ease } from "../../../assets/tokens/scale";

/** Gizliyken alınan görünüm; görünürken hepsi sıfırlanır. */
export type MotionFrom = { opacity?: number; x?: number; y?: number; scale?: number };

type MotionProps = Omit<ViewProps, "style"> & {
  visible: boolean;
  from: MotionFrom;
  duration: number;
  curve?: Curve;
  /** Opaklığın ayrı süresi; verilmezse hareketle aynıdır. */
  fade?: number;
  animated?: boolean;
  /** Eklendiği anda da `from` görünümünden başlar. */
  appear?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Görünüp kaybolurken kayan, büyüyen ya da soluklaşan kutu. */
const Motion: React.FC<MotionProps> = ({
  visible,
  from,
  duration,
  curve = ease.emphasized,
  fade,
  animated = true,
  appear = false,
  style,
  ...attributes
}) => {
  // variables
  const target = visible ? 1 : 0;
  const initial = appear && animated ? 0 : target;
  const between = (hidden: number, shown: number) => ({ inputRange: [0, 1], outputRange: [hidden, shown] });

  // hooks
  const move = useTransition(target, { duration, curve, animated, initial });
  const opacity = useTransition(target, {
    duration: fade ?? duration,
    curve: fade === undefined ? curve : ease.css,
    animated,
    initial,
  });

  return (
    <Animated.View
      {...attributes}
      style={[
        {
          opacity: opacity.interpolate(between(from.opacity ?? 1, 1)),
          transform: [
            { translateX: move.interpolate(between(from.x ?? 0, 0)) },
            { translateY: move.interpolate(between(from.y ?? 0, 0)) },
            { scale: move.interpolate(between(from.scale ?? 1, 1)) },
          ],
        },
        style,
      ]}
    />
  );
};

Motion.displayName = "Motion";
export default Motion;
