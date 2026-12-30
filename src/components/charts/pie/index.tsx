import React, { useMemo } from "react";
import { Text, View } from "react-native";
import type IProps from "./IProps";
import { palette } from "../../../assets/tokens/primitives";
import Ring from "../../../libs/infrastructure/shared/Ring";
import { formatPercent, getArcs, getSlices } from "./helpers";
import useStyles, { PIE } from "./styles";

const Pie: React.FC<IProps> = ({ title, data, size = PIE.size, style, ...attributes }) => {
  // hooks
  const styles = useStyles();
  const slices = useMemo(() => getSlices(data), [data]);
  const arcs = useMemo(() => getArcs(slices), [slices]);

  return (
    <View {...attributes} style={[styles.root, style]}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <View style={styles.body}>
        <View aria-hidden style={{ width: size, height: size }}>
          {arcs.map((arc) => (
            <Ring
              key={arc.key}
              size={size}
              strokeWidth={PIE.ring}
              color={palette[arc.background]}
              start={(arc.start * 360) / 100}
              sweep={(arc.length * 360) / 100}
              style={styles.arc}
            />
          ))}
          <View style={styles.inner} />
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
