import React from "react";
import { Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import type { Tone } from "../../../libs/infrastructure/shared/TONES";
import type { Sizes } from "../../../libs/infrastructure/types";
import useStyles, { BADGE_SIZE, pulse } from "./styles";

type MarkProps = {
  tone: Tone;
  size: Sizes;
  radius: number;
  /** Verilmezse nokta çizilir. */
  label?: string;
  /** Çevredeki zemin rengindeki halka; yalnız bir öğenin üstünde duran işarette gerekir. */
  outlined?: boolean;
  pulsing?: boolean;
  style?: StyleProp<ViewStyle>;
};

const Mark: React.FC<MarkProps> = ({ tone, size, radius, label, outlined, pulsing, style }) => {
  // hooks
  const styles = useStyles();
  const reducedMotion = useReducedMotion();

  // variables
  const metrics = BADGE_SIZE[size];
  const outline = 2 * (styles.mark.borderWidth as number);
  const dot = label === undefined;
  const box = dot ? metrics.dot + outline : metrics.mark;

  // refs
  const _markStyle: StyleProp<ViewStyle>[] = [
    styles.mark,
    { minWidth: box, height: box, backgroundColor: tone.solid },
    dot ? undefined : { paddingHorizontal: metrics.markPadding - outline / 2, borderRadius: radius },
    // Çerçevesi olmayan nokta kendi ölçüsünde kalır
    !outlined && dot ? { minWidth: metrics.dot, height: metrics.dot, borderWidth: 0 } : undefined,
    !outlined && !dot ? { borderColor: tone.solid } : undefined,
    style,
  ];

  return (
    <View aria-hidden={dot || undefined} style={_markStyle}>
      {dot && pulsing && !reducedMotion ? (
        <Animated.View
          style={[styles.pulse, { width: metrics.dot, height: metrics.dot, backgroundColor: tone.solid }, pulse]}
        />
      ) : null}
      {dot ? null : (
        <Text numberOfLines={1} style={[styles.count, metrics.font, { color: tone.onSolid }]}>
          {label}
        </Text>
      )}
    </View>
  );
};

Mark.displayName = "Badge.Mark";
export default Mark;
