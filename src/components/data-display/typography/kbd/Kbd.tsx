import React from "react";
import { Text, View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import useTheme from "../../../../libs/core/application/hooks/useTheme";
import type IProps from "./IProps";
import { KBD_SIZE, kbdTint, styles } from "./styles";

const Kbd: React.FC<IProps> = ({ children, color = "gray", size = "md", fontWeight = "500", style, ...attributes }) => {
  // hooks
  const theme = useTheme();

  // variables
  const tint = kbdTint(color, theme);

  // refs
  const _kbdStyle: StyleProp<ViewStyle>[] = [
    styles.root,
    KBD_SIZE[size].root,
    { borderColor: tint.border, backgroundColor: tint.background },
    style,
  ];
  const _textStyle: StyleProp<TextStyle>[] = [
    KBD_SIZE[size].text,
    theme.font("code", fontWeight),
    { color: tint.text },
  ];

  return (
    <View {...attributes} style={_kbdStyle}>
      <Text style={_textStyle}>{children}</Text>
    </View>
  );
};

Kbd.displayName = "Kbd";
export default Kbd;
