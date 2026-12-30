import React from "react";
import { Platform, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";
import type IProps from "./IProps";
import { getProgressColor, normalizeProgressValue } from "./helpers";
import useStyles, { CIRCLE_SIZE, fillTransition, LINE_SIZE, shine } from "./styles";

const RADIUS = 16;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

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

  // variables
  const normalized = normalizeProgressValue(value);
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
    const ring = { cx: 18, cy: 18, r: RADIUS, strokeWidth: stroke, fill: "none" } as const;

    return (
      <View {...accessibility} {...attributes} style={[styles.circle, { width: box, height: box }, style]}>
        {/* Çizgi çizim alanından taşar; web dışında taşan kısım kesilmesin diye alan genişletilir */}
        <Svg
          viewBox={`${-stroke / 2} ${-stroke / 2} ${36 + stroke} ${36 + stroke}`}
          width={(box * (36 + stroke)) / 36}
          height={(box * (36 + stroke)) / 36}
          style={styles.ring}
          {...(Platform.OS === "web" ? { "aria-hidden": true } : undefined)}
        >
          <Circle {...ring} stroke={colors.track} />
          {normalized > 0 ? (
            <Circle
              {...ring}
              stroke={colors.fill}
              strokeLinecap={normalized >= 100 ? "butt" : "round"}
              strokeDasharray={[(CIRCUMFERENCE * normalized) / 100, CIRCUMFERENCE]}
            />
          ) : null}
        </Svg>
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
          { width: `${normalized}%`, backgroundColor: colors.fill },
          reducedMotion ? undefined : fillTransition,
        ]}
      >
        <View style={styles.clip}>{moving ? <Animated.View style={[styles.shine, shine]} /> : null}</View>
        {isVisibleValue ? (
          <View style={[styles.label, normalized <= 0 ? styles.labelIdle : undefined, { backgroundColor: colors.fill }]}>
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
