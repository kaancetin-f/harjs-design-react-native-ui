import React from "react";
import { View } from "react-native";
import type { IItemProps } from "./IProps";

// Genişliği Grid verir; colSpan'i Grid okur
const Item: React.FC<IItemProps> = ({ children, colSpan: _colSpan, style, ...attributes }) => (
  <View {...attributes} style={[{ flexGrow: 1 }, style]}>
    {children}
  </View>
);

Item.displayName = "Grid.Item";
export default Item;
