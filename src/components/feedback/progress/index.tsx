import React from "react";
import { Animated, PixelRatio, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { duration } from "../../../assets/tokens/scale";
import useReducedMotion from "../../../libs/core/application/hooks/useReducedMotion";
import useTransition from "../../../libs/core/application/hooks/useTransition";
import Ring from "../../../libs/infrastructure/shared/Ring";
import Shine from "../../../libs/infrastructure/shared/Shine";
import { getProgressColor, normalizeProgressValue } from "./helpers";
import useStyles, { CIRCLE_SIZE, LINE_SIZE, SHINE } from "./styles";

// Halkanın 36 birimlik çizim alanındaki çapı (çizginin ortasından)
const DIAMETER = 32;
const CANVAS = 36;

const Progress: React.FC<IProps> = ({
  value,
  reverse = false,
  isVisibleValue = false,
  color,
  size = "md",
  type = "line",
  config,
  style,
  ...attributes
}) => {
  // hooks
  const styles = useStyles();
  const reducedMotion = useReducedMotion();
  const normalized = normalizeProgressValue(value);
  const filled = useTransition(normalized, { duration: duration[240], animated: !reducedMotion, native: false });

  // variables
  const colors = styles.colors[getProgressColor(value, color, reverse, config?.autoColor)];
  const percent = `${Math.round(normalized)}%`;
  const moving = normalized > 0 && normalized < 100 && !reducedMotion;
  const accessibility = {
    accessible: true,
    accessibilityRole: "progressbar",
    accessibilityValue: { min: 0, max: 100, now: Math.round(normalized) },
  } as const;

  if (type === "circle") {
    const { box, stroke, font } = CIRCLE_SIZE[size];
    // Çizgi çift piksel olur; tek olsa yuvarlak uç yarım piksel kayar
    const ring = {
      size: (box * (DIAMETER + stroke)) / CANVAS,
      strokeWidth: PixelRatio.roundToNearestPixel((box * stroke) / CANVAS / 2) * 2,
      style: styles.ring,
    };

    return (
      <View {...accessibility} {...attributes} style={[styles.circle, { width: box, height: box }, style]}>
        <Ring {...ring} color={colors.track} />
        <Ring {...ring} color={colors.fill} sweep={(normalized * 360) / 100} rounded />
        {isVisibleValue ? (
          <Text allowFontScaling={false} style={[styles.text, { color: colors.text, fontSize: font }]}>
            {percent}
          </Text>
        ) : null}
      </View>
    );
  }

  // refs
  const _lineStyle: StyleProp<ViewStyle>[] = [
    styles.line,
    { height: LINE_SIZE[size], backgroundColor: colors.track },
    isVisibleValue ? styles.labelled : undefined,
    style,
  ];

  return (
    <View {...accessibility} {...attributes} style={_lineStyle}>
      <Animated.View
        style={[
          styles.fill,
          {
            width: filled.interpolate({ inputRange: [0, 100], outputRange: ["0%", "100%"] }),
            backgroundColor: colors.fill,
          },
        ]}
      >
        <View style={styles.clip}>{moving ? <Shine {...SHINE} style={styles.shine} /> : null}</View>
        {isVisibleValue ? (
          <View
            style={[styles.label, normalized <= 0 ? styles.labelIdle : undefined, { backgroundColor: colors.fill }]}
          >
            <Text allowFontScaling={false} numberOfLines={1} style={[styles.text, { color: colors.onFill }]}>
              {percent}
            </Text>
          </View>
        ) : null}
      </Animated.View>
    </View>
  );
};

Progress.displayName = "Progress";
export default Progress;
