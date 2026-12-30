import React from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { defined } from "../helpers";

const Flex: React.FC<IProps> = ({
  children,
  flexDirection = "row",
  flexWrap = "nowrap",
  justifyContent = "flex-start",
  alignItems = "stretch",
  alignContent,
  alignSelf,
  flex,
  flexGrow,
  flexShrink,
  flexBasis,
  gap,
  rowGap,
  columnGap,
  width,
  height,
  style,
  ...attributes
}) => {
  // refs
  const _flexStyle: StyleProp<ViewStyle>[] = [
    { flexDirection, flexWrap, justifyContent, alignItems },
    defined({ alignContent, alignSelf, flex, flexGrow, flexShrink, flexBasis }),
    defined({ gap, rowGap, columnGap, width, height }),
    style,
  ];

  return (
    <View {...attributes} style={_flexStyle}>
      {children}
    </View>
  );
};

Flex.displayName = "Flex";
export default Flex;
