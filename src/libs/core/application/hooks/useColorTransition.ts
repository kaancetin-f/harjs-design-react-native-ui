import { useState } from "react";
import type { Animated } from "react-native";
import type { TransitionOptions } from "./useTransition";
import useTransition from "./useTransition";

/** Renk değişince eskisinden yenisine geçen değer. */
const useColorTransition = (
  color: string,
  options: Omit<TransitionOptions, "native" | "initial">,
): Animated.AnimatedInterpolation<string> => {
  // states
  const [change, setChange] = useState({ index: 0, from: color, to: color });
  if (change.to !== color) setChange({ index: change.index + 1, from: change.to, to: color });

  // hooks
  // Her değişim bir sonraki sayıya ilerler; böylece ilk karede hâlâ eski renk görünür
  const progress = useTransition(change.index, { ...options, native: false });

  return progress.interpolate({
    inputRange: [change.index - 1, change.index],
    outputRange: [change.from, change.to],
    extrapolate: "clamp",
  });
};

export default useColorTransition;
