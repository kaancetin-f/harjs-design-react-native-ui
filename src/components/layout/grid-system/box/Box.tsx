import React from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { space } from "../../../../assets/tokens/primitives";

const Box: React.FC<IProps> = ({ children, direction = "flex-start", gap = space[8], style, ...attributes }) => {
  // refs
  const _boxStyle: StyleProp<ViewStyle>[] = [
    { flexDirection: "row", alignItems: "center", justifyContent: direction, gap: gap as number },
    style,
  ];

  return (
    <View {...attributes} style={_boxStyle}>
      {children}
    </View>
  );
};

Box.displayName = "Box";
export default Box;
