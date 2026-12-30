import React from "react";
import { Text } from "react-native";
import type { StyleProp, TextStyle } from "react-native";
import useTheme from "../../../../libs/core/application/hooks/useTheme";
import { textColor } from "../colors";
import { toUpper } from "../helpers";
import type IProps from "./IProps";
import { TITLE_SIZE } from "./styles";

const Title: React.FC<IProps> = ({
  children,
  size = "md",
  align = "left",
  upperCase = false,
  fontWeight,
  color,
  style,
  ...attributes
}) => {
  // hooks
  const theme = useTheme();

  // refs
  const _titleStyle: StyleProp<TextStyle>[] = [
    TITLE_SIZE[size].text,
    theme.font("interface", fontWeight ?? TITLE_SIZE[size].weight),
    { color: textColor(color, theme), textAlign: align },
    style,
  ];

  return (
    <Text accessibilityRole="header" {...attributes} style={_titleStyle}>
      {toUpper(children, upperCase)}
    </Text>
  );
};

Title.displayName = "Title";
export default Title;
