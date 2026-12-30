import React from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { space, stroke } from "../../../assets/tokens/primitives";
import Line from "../../../libs/infrastructure/shared/Line";
import TextContent, { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import { fadeGradient } from "./helpers";
import useStyles from "./styles";

const Divider: React.FC<IProps> = ({
  children,
  orientation = "horizontal",
  variant = "solid",
  align = "center",
  color = "gray",
  config,
  style,
  ...attributes
}) => {
  // hooks
  const styles = useStyles();

  // variables
  const vertical = orientation === "vertical";
  const labeled = hasContent(children);
  const tone = styles.colors[color];

  // refs
  const _dividerStyle: StyleProp<ViewStyle>[] = [vertical ? styles.vertical : styles.horizontal];
  if (config?.margin !== undefined) {
    _dividerStyle.push({ marginVertical: config.margin, marginHorizontal: config.margin });
  }
  _dividerStyle.push(style);

  // methods
  const renderLine = (part: "only" | "first" | "last") => {
    const short = (part === "first" && align === "start") || (part === "last" && align === "end");
    const gradient = variant === "fade" ? fadeGradient(tone.line, vertical, part, align) : undefined;

    return (
      <Line
        vertical={vertical}
        type={variant === "dashed" ? "dashed" : "solid"}
        thickness={variant === "fade" ? space[2] : stroke[1]}
        color={tone.line}
        style={[
          short ? styles.edge : styles.line,
          gradient ? { backgroundColor: "transparent", backgroundImage: gradient } : undefined,
        ]}
      />
    );
  };

  return (
    <View role="separator" {...attributes} style={_dividerStyle}>
      {renderLine(labeled ? "first" : "only")}
      {labeled ? (
        <TextContent
          numberOfLines={1}
          style={[styles.label, vertical ? styles.labelVertical : styles.labelHorizontal, { color: tone.label }]}
        >
          {children}
        </TextContent>
      ) : null}
      {labeled ? renderLine("last") : null}
    </View>
  );
};

Divider.displayName = "Divider";
export default Divider;
