import React from "react";
import { useWindowDimensions, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { space } from "../../../../assets/tokens/primitives";
import { columnWidth, resolveSpan } from "../helpers";

const ALIGN = { left: "flex-start", center: "center", right: "flex-end" } as const;

const Column: React.FC<IProps> = ({ children, size, align, style, ...attributes }) => {
  // hooks
  const { width } = useWindowDimensions();

  // variables
  const layout = columnWidth(size, resolveSpan(size, width), width);

  // refs
  const _columnStyle: StyleProp<ViewStyle>[] = [{ paddingTop: space[12], paddingLeft: space[12] }, layout as ViewStyle];
  if (align) _columnStyle.push({ flexDirection: "row", justifyContent: ALIGN[align] });
  _columnStyle.push(style);

  return (
    <View {...attributes} style={_columnStyle}>
      {children}
    </View>
  );
};

Column.displayName = "Column";
export default Column;
