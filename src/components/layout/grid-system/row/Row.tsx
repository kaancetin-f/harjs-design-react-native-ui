import React from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { space } from "../../../../assets/tokens/primitives";

const Row: React.FC<IProps> = ({ children, style, ...attributes }) => {
  // refs
  // Sütun aralığı Column'un kendi iç boşluğudur; eksi kenar boşluğu dıştaki fazlalığı geri alır
  const _rowStyle: StyleProp<ViewStyle>[] = [
    { flexDirection: "row", flexWrap: "wrap", marginTop: -space[12], marginLeft: -space[12] },
    style,
  ];

  return (
    <View {...attributes} style={_rowStyle}>
      {children}
    </View>
  );
};

Row.displayName = "Row";
export default Row;
