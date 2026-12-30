import React from "react";
import { Image, View } from "react-native";
import type IProps from "./IProps";
import type { EmptyStateIllustration } from "./IProps";
import { ILLUSTRATION_IMAGES } from "../../../assets/images";
import { toImageSource } from "../../../libs/infrastructure/shared/IMAGE";
import TextContent, { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import useStyles, { ILLUSTRATION_SIZE } from "./styles";

const EmptyState: React.FC<IProps> = ({ illustration = "inbox", title, description, action, style, ...attributes }) => {
  // hooks
  const styles = useStyles();

  // variables
  const drawing =
    typeof illustration === "string" ? ILLUSTRATION_IMAGES[illustration as EmptyStateIllustration] : undefined;
  const graphic = drawing ? (
    <View style={ILLUSTRATION_SIZE}>
      <View style={styles.backdrop} />
      <Image fadeDuration={0} source={toImageSource(drawing)} tintColor={styles.drawing} style={ILLUSTRATION_SIZE} />
    </View>
  ) : (
    illustration
  );

  return (
    <View {...attributes} style={[styles.root, style]}>
      {graphic ? <View aria-hidden>{graphic}</View> : null}
      {hasContent(title) || hasContent(description) ? (
        <View style={styles.copy}>
          <TextContent accessibilityRole="header" style={styles.title}>
            {title}
          </TextContent>
          <TextContent style={styles.description}>{description}</TextContent>
        </View>
      ) : null}
      {action}
    </View>
  );
};

EmptyState.displayName = "EmptyState";
export default EmptyState;
