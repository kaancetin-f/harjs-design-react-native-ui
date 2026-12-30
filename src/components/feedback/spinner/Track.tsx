import React, { memo } from "react";
import Animated, { useReducedMotion } from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";
import { trackGeometry } from "./helpers";
import { spin } from "./styles";

type TrackProps = { size: number; strokeWidth: number; color: string };

/** Dönen halka. Spinner ve Button'ın yükleniyor durumu ortak kullanır. */
const Track: React.FC<TrackProps> = ({ size, strokeWidth, color }) => {
  // hooks
  const reducedMotion = useReducedMotion();

  // variables
  const { center, radius, dash } = trackGeometry(size, strokeWidth);

  return (
    <Animated.View style={[{ width: size, height: size }, reducedMotion ? undefined : spin]}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={dash}
        />
      </Svg>
    </Animated.View>
  );
};

Track.displayName = "SpinnerTrack";
export default memo(Track);
