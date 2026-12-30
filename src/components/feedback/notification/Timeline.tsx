import React, { useEffect, useRef, useState } from "react";
import { Animated } from "react-native";
import { ease } from "../../../assets/tokens/scale";
import { NATIVE_DRIVER, toEasing } from "../../../libs/core/application/hooks/useTransition";
import useStyles from "./styles";

type TimelineProps = {
  total: number;
  /** Çizgi bu kadar ilerlemiş başlar. */
  elapsed: number;
  paused: boolean;
};

/** Bildirimin kalan süresini gösteren çizgi. */
const Timeline: React.FC<TimelineProps> = ({ total, elapsed, paused }) => {
  // refs
  const _left = useRef(Math.max(total - elapsed, 0));

  // states
  const [value] = useState(() => new Animated.Value(_left.current / total));

  // hooks
  const styles = useStyles();

  // useEffects
  // Durunca kalan süre saklanır, sürünce çizgi oradan ilerler
  useEffect(() => {
    if (paused) return;
    const startedAt = Date.now();
    const animation = Animated.timing(value, {
      toValue: 0,
      duration: _left.current,
      easing: toEasing(ease.linear),
      useNativeDriver: NATIVE_DRIVER,
      isInteraction: false,
    });
    animation.start();
    return () => {
      animation.stop();
      _left.current = Math.max(_left.current - (Date.now() - startedAt), 0);
      value.setValue(_left.current / total);
    };
  }, [paused, total, value]);

  return <Animated.View style={[styles.fill, { transform: [{ scaleX: value }] }]} />;
};

Timeline.displayName = "Notification.Timeline";
export default Timeline;
