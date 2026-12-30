import React, { memo } from "react";
import { Animated } from "react-native";
import { ease } from "../../../assets/tokens/scale";
import useLoop from "../../../libs/core/application/hooks/useLoop";
import useReducedMotion from "../../../libs/core/application/hooks/useReducedMotion";
import Ring from "../../../libs/infrastructure/shared/Ring";
import { ARC, TURN } from "./styles";

type TrackProps = { size: number; strokeWidth: number; color: string };

/** Dönen halka. Spinner ve Button'ın yükleniyor durumu ortak kullanır. */
const Track: React.FC<TrackProps> = ({ size, strokeWidth, color }) => {
  // hooks
  const reducedMotion = useReducedMotion();
  const progress = useLoop(TURN, ease.linear, !reducedMotion);

  return (
    <Animated.View
      style={{
        width: size,
        height: size,
        transform: [{ rotate: progress.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "360deg"] }) }],
      }}
    >
      {/* Boşluk eskisi gibi üstten sola uzanır: SVG yayı saat 3 yönünden başlar */}
      <Ring size={size} strokeWidth={strokeWidth} color={color} start={90} sweep={ARC} />
    </Animated.View>
  );
};

Track.displayName = "SpinnerTrack";
export default memo(Track);
