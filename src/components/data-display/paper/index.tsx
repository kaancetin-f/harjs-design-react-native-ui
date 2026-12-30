import React from "react";
import { Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import TextContent, { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import useStyles, { PAPER_ELEVATION } from "./styles";

const Paper: React.FC<IProps> = ({ children, title, action, elevation = 1, style, ...attributes }) => {
  // hooks
  const styles = useStyles();

  // refs
  const _paperStyle: StyleProp<ViewStyle>[] = [styles.root, { boxShadow: PAPER_ELEVATION[elevation] }, style];

  // variables
  const hasHeader = Boolean(title || action);

  return (
    <View {...attributes} style={_paperStyle}>
      {hasHeader ? (
        <View style={styles.header}>
          {title ? (
            <Text accessibilityRole="header" style={styles.title}>
              {title}
            </Text>
          ) : null}
          {action ? <View style={styles.actions}>{action}</View> : null}
        </View>
      ) : null}
      {hasContent(children) ? (
        <View style={hasHeader ? styles.divided : undefined}>
          <TextContent style={styles.content}>{children}</TextContent>
        </View>
      ) : null}
    </View>
  );
};

Paper.displayName = "Paper";
export default Paper;
