import React from "react";
import { Text, View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import useTheme from "../../../../libs/core/application/hooks/useTheme";
import { PARAGRAPH_SIZE } from "../paragraph/styles";
import type IProps from "./IProps";
import useStyles, { blockquoteTint } from "./styles";

const Blockquote: React.FC<IProps> = ({
  children,
  color = "gray",
  align = "left",
  size = "md",
  fontWeight = "400",
  cite,
  style,
  ...attributes
}) => {
  // hooks
  const theme = useTheme();
  const styles = useStyles();

  // variables
  const tint = blockquoteTint(color, theme);

  // refs
  const _blockquoteStyle: StyleProp<ViewStyle>[] = [
    styles.root,
    { borderLeftColor: tint.border, backgroundColor: tint.background },
    style,
  ];
  const _quoteStyle: StyleProp<TextStyle>[] = [
    PARAGRAPH_SIZE[size],
    theme.font("interface", fontWeight),
    styles.quote,
    { textAlign: align },
  ];

  return (
    <View {...attributes} style={_blockquoteStyle}>
      <Text style={_quoteStyle}>{children}</Text>
      {cite ? <Text style={[styles.cite, { textAlign: align }]}>{cite}</Text> : null}
    </View>
  );
};

Blockquote.displayName = "Blockquote";
export default Blockquote;
