import React from "react";
import { View } from "react-native";
import Svg, { Path } from "react-native-svg";
import type IProps from "./IProps";
import type { EmptyStateIllustration } from "./IProps";
import { stroke } from "../../../assets/tokens/primitives";
import TextContent, { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import useStyles, { ILLUSTRATION_SIZE } from "./styles";

// Caner'in Empty State Figma bileşenlerinden dışa aktarılan 72×56 vektörler; renkler temadan gelir.
const BACKDROP =
  "M30 2H42C48.3652 2 54.4697 4.52856 58.9706 9.02944C63.4714 13.5303 66 19.6348 66 26C66 32.3652 63.4714 38.4697 58.9706 42.9706C54.4697 47.4714 48.3652 50 42 50H30C23.6348 50 17.5303 47.4714 13.0294 42.9706C8.52856 38.4697 6 32.3652 6 26C6 19.6348 8.52856 13.5303 13.0294 9.02944C17.5303 4.52856 23.6348 2 30 2Z";

const ILLUSTRATION_PATHS = {
  inbox: "M54 25V42H18V25L25 12H47L54 25ZM18 25H29L32 30H40L43 25H54M34 8V4M48 7L51 4M22 7L19 4",
  search:
    "M37 39H18V12H49V24M24 20H43M24 27H34M24 33H32M52 41L60 49M54 35C54 37.3869 53.0518 39.6761 51.364 41.364C49.6761 43.0518 47.3869 44 45 44C42.6131 44 40.3239 43.0518 38.636 41.364C36.9482 39.6761 36 37.3869 36 35C36 32.6131 36.9482 30.3239 38.636 28.636C40.3239 26.9482 42.6131 26 45 26C47.3869 26 49.6761 26.9482 51.364 28.636C53.0518 30.3239 54 32.6131 54 35Z",
} as const;

const EmptyState: React.FC<IProps> = ({
  illustration = "inbox",
  title,
  description,
  action,
  style,
  ...attributes
}) => {
  // hooks
  const styles = useStyles();

  // variables
  const drawing =
    typeof illustration === "string" ? ILLUSTRATION_PATHS[illustration as EmptyStateIllustration] : undefined;
  const graphic = drawing ? (
    <Svg viewBox="0 0 72 56" {...ILLUSTRATION_SIZE} fill="none">
      <Path d={BACKDROP} fill={styles.backdrop} />
      <Path
        d={drawing}
        stroke={styles.drawing}
        strokeWidth={stroke[2]}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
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
