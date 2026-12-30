import React from "react";
import { ScrollView, Text } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { highlight as highlightCode, registerHighlighter } from "./highlight";
import type IProps from "./IProps";
import useStyles from "./styles";

type CodeComponent = React.FC<IProps> & {
  registerHighlighter: typeof registerHighlighter;
};

const Code: CodeComponent = ({
  children,
  code,
  lang = "tsx",
  highlight,
  style,
  contentContainerStyle,
  ...attributes
}) => {
  // hooks
  const styles = useStyles();

  // refs
  const _codeStyle: StyleProp<ViewStyle>[] = [styles.root, style];

  // variables
  const source = code ?? children ?? "";
  const tokens = highlight ? highlight(source, lang) : highlightCode(source, lang);

  return (
    <ScrollView
      horizontal
      {...attributes}
      style={_codeStyle}
      contentContainerStyle={[styles.content, contentContainerStyle]}
    >
      <Text selectable style={styles.code}>
        {tokens.map((token, index) => (
          <Text key={index} style={styles.kinds[token.kind]}>
            {token.value}
          </Text>
        ))}
      </Text>
    </ScrollView>
  );
};

Code.displayName = "Code";
Code.registerHighlighter = registerHighlighter;

export default Code;
