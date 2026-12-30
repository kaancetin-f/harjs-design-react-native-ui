import { useEffect, useState } from "react";
import { Animated } from "react-native";
import type { Curve } from "./useTransition";
import { NATIVE_DRIVER, toEasing } from "./useTransition";

/** 0'dan 1'e sürekli tekrar eden değer. Yalnız transform ve opacity'de kullanılır. */
const useLoop = (duration: number, curve: Curve, active: boolean) => {
  // states
  const [value] = useState(() => new Animated.Value(0));

  // useEffects
  useEffect(() => {
    if (!active) return;
    value.setValue(0);
    const loop = Animated.loop(
      Animated.timing(value, {
        toValue: 1,
        duration,
        easing: toEasing(curve),
        useNativeDriver: NATIVE_DRIVER,
        isInteraction: false,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [active, curve, duration, value]);

  return value;
};

export default useLoop;
