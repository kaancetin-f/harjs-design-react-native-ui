import { useMemo, useRef } from "react";
import { Animated, PanResponder, Platform } from "react-native";
import type { PanResponderInstance } from "react-native";
import { space } from "../../../assets/tokens/primitives";
import { isDismissed, isSwipe, travel } from "./swipe";
import type { SwipeDirection } from "./swipe";

type Swipe = {
  handlers: PanResponderInstance["panHandlers"];
  /** `Animated.View` stiline verilir. */
  style: { transform: ({ translateX: Animated.Value } | { translateY: Animated.Value })[] };
  reset: () => void;
};

type SwipeOptions = { directions: SwipeDirection[]; onDismiss: () => void; disabled?: boolean };

// Native sürücü web'de yoktur, uyarı yazar
const useNativeDriver = Platform.OS !== "web";

/** Öğeyi parmakla sürükletir; yeterince uzağa ya da hızlı çekilince `onDismiss` çağırır, yoksa yerine döner. */
const useSwipe = ({ directions, onDismiss, disabled }: SwipeOptions): Swipe => {
  // refs
  const _offset = useRef(new Animated.Value(0)).current;
  const _options = useRef({ directions, onDismiss, disabled });
  _options.current = { directions, onDismiss, disabled };

  // variables
  const vertical = directions.includes("down") || directions.includes("up");

  // hooks
  const responder = useMemo(() => {
    const settle = () => Animated.spring(_offset, { toValue: 0, useNativeDriver, bounciness: 0 }).start();

    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        !_options.current.disabled && isSwipe(_options.current.directions, dx, dy, space[8]),
      onPanResponderMove: (_, { dx, dy }) => _offset.setValue(travel(_options.current.directions, dx, dy)),
      onPanResponderRelease: (_, { dx, dy, vx, vy }) => {
        if (isDismissed(_options.current.directions, { dx, dy, vx, vy }, space[80])) _options.current.onDismiss();
        else settle();
      },
      onPanResponderTerminate: settle,
      onPanResponderTerminationRequest: () => false,
    });
  }, [_offset]);

  return {
    handlers: responder.panHandlers,
    style: { transform: [vertical ? { translateY: _offset } : { translateX: _offset }] },
    reset: () => _offset.setValue(0),
  };
};

export default useSwipe;
