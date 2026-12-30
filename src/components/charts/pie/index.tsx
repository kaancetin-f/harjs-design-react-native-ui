import React, { useMemo } from "react";
import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import type IProps from "./IProps";
import { palette } from "../../../assets/tokens/primitives";
import { formatPercent, getArcs, getSlices } from "./helpers";
import useStyles, { PIE } from "./styles";

const Pie: React.FC<IProps> = ({ title, data, size = PIE.size, style, ...attributes }) => {
  // hooks
  const styles = useStyles();
  const slices = useMemo(() => getSlices(data), [data]);
  const arcs = useMemo(() => getArcs(slices), [slices]);

  // variables
  const center = size / 2;
  const ringRadius = center - PIE.ring / 2;
  const length = 2 * Math.PI * ringRadius;

  return (
    <View {...attributes} style={[styles.root, style]}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <View style={styles.body}>
        <View aria-hidden style={{ width: size, height: size, transform: [{ rotate: "-90deg" }] }}>
          <Svg width={size} height={size}>
            {arcs.map((arc) => (
              <Circle
                key={arc.key}
                cx={center}
                cy={center}
                r={ringRadius}
                fill="none"
                stroke={palette[arc.background]}
                strokeWidth={PIE.ring}
                strokeDasharray={[(length * arc.length) / 100, length]}
                strokeDashoffset={(-length * arc.start) / 100}
              />
            ))}
            <Circle
              cx={center}
              cy={center}
              r={center - PIE.ring - PIE.inner / 2}
              fill="none"
              stroke={styles.inner}
              strokeWidth={PIE.inner}
            />
          </Svg>
        </View>
        <View style={styles.legend}>
          {slices.map((slice) => {
            const color = palette[slice.color];
            const percent = formatPercent(slice.percent);

            return (
              <View key={slice.key} accessible accessibilityLabel={`${slice.text}, ${percent}%`} style={styles.item}>
                <View style={[styles.badge, { backgroundColor: palette[slice.background] }]}>
                  <View style={styles.sign}>
                    <Text allowFontScaling={false} style={[styles.signText, { color }]}>
                      %
                    </Text>
                  </View>
                  <Text allowFontScaling={false} style={[styles.percent, { color }]}>
                    {percent}
                  </Text>
                </View>
                <Text style={styles.label}>{slice.text}</Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};

Pie.displayName = "Pie";
export default Pie;
