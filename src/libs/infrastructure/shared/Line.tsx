import React from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { space } from "../../../assets/tokens/primitives";

type LineProps = {
  color: string;
  thickness: number;
  type?: "solid" | "dashed" | "dotted";
  vertical?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * İnce çizgi. iOS kesikli kenarlığı yalnız dört kenar birden verilince çizer; bu yüzden kesikli çizgi,
 * taşan kısmı gizlenen dört kenarlı bir kutunun ilk kenarıdır.
 */
const Line: React.FC<LineProps> = ({ color, thickness, type = "solid", vertical, style }) => {
  // refs
  const _lineStyle: StyleProp<ViewStyle>[] = [
    vertical ? { width: thickness } : { height: thickness },
    type === "solid" ? { backgroundColor: color } : { overflow: "hidden" },
    style,
  ];

  return (
    <View aria-hidden style={_lineStyle}>
      {type === "solid" ? null : (
        <View
          style={[
            { borderColor: color, borderStyle: type, borderWidth: thickness, flexShrink: 0 },
            vertical ? { width: space[8], height: "100%" } : { height: space[8], width: "100%" },
          ]}
        />
      )}
    </View>
  );
};

Line.displayName = "Line";
export default Line;
