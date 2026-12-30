import React from "react";
import { Text } from "react-native";
import type { StyleProp, TextStyle } from "react-native";
import useTheme from "../../../../libs/core/application/hooks/useTheme";
import { textColor } from "../colors";
import { toUpper } from "../helpers";
import type IProps from "./IProps";
import { PARAGRAPH_SIZE } from "./styles";

const Paragraph: React.FC<IProps> = ({
  children,
  color,
  align = "left",
  size = "md",
  upperCase = false,
  fontWeight = "400",
  style,
  ...attributes
}) => {
  // hooks
  const theme = useTheme();

  // refs
  const _paragraphStyle: StyleProp<TextStyle>[] = [
    PARAGRAPH_SIZE[size],
    theme.font("interface", fontWeight),
    { color: textColor(color, theme), textAlign: align },
    style,
  ];

  return (
    <Text {...attributes} style={_paragraphStyle}>
      {toUpper(children, upperCase)}
    </Text>
  );
};

Paragraph.displayName = "Paragraph";
export default Paragraph;
