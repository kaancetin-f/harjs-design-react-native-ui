import { useLayoutEffect, useRef, useState } from "react";
import { Animated, Easing, Platform } from "react-native";
import { ease } from "../../../../assets/tokens/scale";

export type Curve = (typeof ease)[keyof typeof ease];

export type TransitionOptions = {
  duration: number;
  delay?: number;
  curve?: Curve;
  /** false ise değer geçişsiz değişir. */
  animated?: boolean;
  /** Ölçü ve renk geçişlerinde false verilir; yerel sürücü yalnız transform ve opacity'yi taşır. */
  native?: boolean;
  /** İlk değer; verilirse bileşen eklenir eklenmez hedefe doğru hareket eder. */
  initial?: number;
};

/** Yerel sürücü web'de yoktur, uyarı yazar. */
export const NATIVE_DRIVER = Platform.OS !== "web";

export const toEasing = ([x1, y1, x2, y2]: Curve) => Easing.bezier(x1, y1, x2, y2);

/** Hedefi değişince ona doğru yumuşakça ilerleyen değer (CSS transition karşılığı). */
const useTransition = (target: number, options: TransitionOptions) => {
  // states
  const [value] = useState(() => new Animated.Value(options.initial ?? target));

  // refs
  const _target = useRef<number | undefined>(options.initial ?? target);
  const _options = useRef(options);
  _options.current = options;

  // useEffects
  // Süren geçiş durdurulmaz: yeni geçiş, değeri bulunduğu yerden devralır
  useLayoutEffect(() => {
    if (_target.current === target) return;
    _target.current = target;

    const { duration, delay = 0, curve = ease.emphasized, animated = true, native = true } = _options.current;
    if (!animated) {
      value.setValue(target);
      return;
    }
    Animated.timing(value, {
      toValue: target,
      duration,
      delay,
      easing: toEasing(curve),
      useNativeDriver: native && NATIVE_DRIVER,
      isInteraction: false,
    }).start();
  }, [target, value]);

  // Bileşen kalkınca çizilmeyen değerin geçişi de durur
  useLayoutEffect(
    () => () => {
      _target.current = undefined;
      value.stopAnimation();
    },
    [value],
  );

  return value;
};

export default useTransition;
